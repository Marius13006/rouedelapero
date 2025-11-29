import type { GameParty } from '@shared/schema';
import { cacheService } from './cache';
import { db } from '@/db';

const PARTY_CACHE_PREFIX = 'party:';
const PARTY_CACHE_TTL = 3600; // 1 hour

export class GameService {
  private getCacheKey(partyId: string): string {
    return `${PARTY_CACHE_PREFIX}${partyId}`;
  }

  async getParty(partyId: string): Promise<GameParty | null> {
    const cacheKey = this.getCacheKey(partyId);
    
    return await cacheService.getOrSet(
      cacheKey,
      async () => {
        const party = await db.query.gameParties.findFirst({
          where: (parties, { eq }) => eq(parties.id, parseInt(partyId)),
          with: {
            players: {
              with: {
                completedChallenges: true
              }
            }
          }
        });

        if (!party) return null;

        return {
          id: party.id.toString(),
          players: party.players.map(p => ({
            id: p.id.toString(),
            name: p.name,
            drinksCount: p.drinksCount || 0,
            challengesCompleted: p.completedChallenges.map(c => c.challengeId)
          })),
          currentPlayerIndex: party.currentPlayerIndex || 0,
          bonusUsed: party.bonusUsed || false,
          challengesCompletedCount: party.challengesCompletedCount || 0,
          targetChallenges: party.targetChallenges || undefined,
          createdAt: party.createdAt || new Date()
        };
      },
      { ttl: PARTY_CACHE_TTL }
    );
  }

  async updateParty(partyId: string, updates: Partial<GameParty>): Promise<GameParty | null> {
    await db.transaction(async (tx) => {
      // Mettre à jour la partie
      await tx
        .update(db.gameParties)
        .set({
          currentPlayerIndex: updates.currentPlayerIndex,
          bonusUsed: updates.bonusUsed,
          challengesCompletedCount: updates.challengesCompletedCount
        })
        .where(eq(db.gameParties.id, parseInt(partyId)));

      // Mettre à jour les joueurs si nécessaire
      if (updates.players) {
        for (const player of updates.players) {
          await tx
            .update(db.players)
            .set({
              drinksCount: player.drinksCount
            })
            .where(eq(db.players.id, parseInt(player.id)));
        }
      }
    });

    // Invalider le cache
    await cacheService.del(this.getCacheKey(partyId));

    // Retourner la partie mise à jour
    return await this.getParty(partyId);
  }

  async addChallengeToPlayer(
    partyId: string,
    playerId: string,
    challengeId: string
  ): Promise<GameParty | null> {
    await db.transaction(async (tx) => {
      // Ajouter le défi
      await tx.insert(db.completedChallenges).values({
        playerId: parseInt(playerId),
        challengeId
      });

      // Incrémenter le compteur
      await tx
        .update(db.gameParties)
        .set({
          challengesCompletedCount: sql`${db.gameParties.challengesCompletedCount} + 1`
        })
        .where(eq(db.gameParties.id, parseInt(partyId)));
    });

    // Invalider le cache
    await cacheService.del(this.getCacheKey(partyId));

    // Retourner la partie mise à jour
    return await this.getParty(partyId);
  }
}