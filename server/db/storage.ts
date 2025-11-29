import { eq, and } from 'drizzle-orm';
import { db } from './index';
import { gameParties, players, completedChallenges } from './schema';
import type { GameParty, Player } from '@shared/schema';

export class DatabaseStorage {
  // Gestion des parties
  async createGameParty(playersList: Player[], targetChallenges?: number): Promise<GameParty> {
    const result = await db.transaction(async (tx) => {
      // Créer la partie
      const [party] = await tx
        .insert(gameParties)
        .values({
          targetChallenges,
          challengesCompletedCount: 0,
          bonusUsed: false
        })
        .returning();

      // Créer les joueurs
      const playersToCreate = playersList.map(p => ({
        gamePartyId: party.id,
        name: p.name,
        drinksCount: 0
      }));

      const createdPlayers = await tx
        .insert(players)
        .values(playersToCreate)
        .returning();

      return {
        id: party.id.toString(),
        players: createdPlayers.map(p => ({
          id: p.id.toString(),
          name: p.name,
          drinksCount: p.drinksCount ?? 0,
          challengesCompleted: [] as string[],
        })),
        bonusUsed: party.bonusUsed ?? false,
        currentPlayerIndex: 0,
        targetChallenges: party.targetChallenges || undefined,
        challengesCompletedCount: party.challengesCompletedCount ?? 0,
        createdAt: party.createdAt ?? new Date(),
      } as unknown as GameParty;
    });

    return result;
  }

  async getGameParty(id: string): Promise<GameParty | null> {
    const party = await db.query.gameParties.findFirst({
      where: eq(gameParties.id, parseInt(id)),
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
        drinksCount: p.drinksCount ?? 0,
        challengesCompleted: p.completedChallenges.map(c => c.challengeId)
      })),
      bonusUsed: party.bonusUsed ?? false,
      challengesCompletedCount: party.challengesCompletedCount ?? 0,
      targetChallenges: party.targetChallenges || undefined,
      createdAt: party.createdAt ?? new Date(),
      currentPlayerIndex: 0,
    };
  }

  async updatePlayerDrinks(partyId: string, playerId: string, drinksCount: number): Promise<void> {
    await db
      .update(players)
      .set({ drinksCount })
      .where(
        and(
          eq(players.id, parseInt(playerId)),
          eq(players.gamePartyId, parseInt(partyId))
        )
      );
  }

  async addChallengeToPlayer(partyId: string, playerId: string, challengeId: string): Promise<void> {
    await db.transaction(async (tx) => {
      // Ajouter le défi complété
      await tx
        .insert(completedChallenges)
        .values({
          playerId: parseInt(playerId),
          challengeId
        });

      // Incrémenter le compteur de défis safely: read current value then update
      const [existing] = await tx.select().from(gameParties).where(eq(gameParties.id, parseInt(partyId))).then();
      const currentCount = (existing?.challengesCompletedCount as number) ?? 0;
      await tx
        .update(gameParties)
        .set({
          challengesCompletedCount: currentCount + 1
        })
        .where(eq(gameParties.id, parseInt(partyId)));
    });
  }

  async markBonusUsed(partyId: string): Promise<void> {
    await db
      .update(gameParties)
      .set({ bonusUsed: true })
      .where(eq(gameParties.id, parseInt(partyId)));
  }
}