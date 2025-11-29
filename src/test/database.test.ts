import { describe, it, expect, vi } from 'vitest';
import { db } from '../db/config';
import { parties, challenges } from '../db/schema';

describe('Database Models', () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    // Nettoyer la base de données de test
    await db.delete(challenges);
    await db.delete(parties);
  });

  describe('Party Model', () => {
    it('should create a new party', async () => {
      const partyData = {
        name: 'Test Party',
        isActive: true,
      };

      const [party] = await db.insert(parties).values(partyData).returning();

      expect(party).toBeDefined();
      expect(party.name).toBe(partyData.name);
      expect(party.isActive).toBe(true);
    });

    it('should retrieve active parties', async () => {
      // Créer quelques parties
      await db.insert(parties).values([
        { name: 'Active 1', isActive: true },
        { name: 'Active 2', isActive: true },
        { name: 'Inactive', isActive: false },
      ]);

      const activeParties = await db
        .select()
        .from(parties)
        .where(eq(parties.isActive, true));

      expect(activeParties).toHaveLength(2);
      expect(activeParties.every(p => p.isActive)).toBe(true);
    });
  });

  describe('Challenge Model', () => {
    it('should create and associate challenges with a party', async () => {
      // Créer une partie
      const [party] = await db
        .insert(parties)
        .values({ name: 'Party with Challenges', isActive: true })
        .returning();

      // Créer des challenges
      const challengeData = {
        content: 'Test Challenge',
        category: 'fun',
        difficulty: 1,
        partyId: party.id,
      };

      const [challenge] = await db
        .insert(challenges)
        .values(challengeData)
        .returning();

      expect(challenge).toBeDefined();
      expect(challenge.partyId).toBe(party.id);
      expect(challenge.content).toBe(challengeData.content);
    });

    it('should mark challenges as completed', async () => {
      // Créer une partie et un challenge
      const [party] = await db
        .insert(parties)
        .values({ name: 'Party', isActive: true })
        .returning();

      const [challenge] = await db
        .insert(challenges)
        .values({
          content: 'Challenge to Complete',
          category: 'fun',
          difficulty: 1,
          partyId: party.id,
          completed: false,
        })
        .returning();

      // Marquer comme complété
      await db
        .update(challenges)
        .set({ completed: true })
        .where(eq(challenges.id, challenge.id));

      // Vérifier le statut
      const [updated] = await db
        .select()
        .from(challenges)
        .where(eq(challenges.id, challenge.id));

      expect(updated.completed).toBe(true);
    });
  });
});