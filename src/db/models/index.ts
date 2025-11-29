import { db } from '../config';
import { parties, challenges, stats } from '../schema';
import { eq, and } from 'drizzle-orm';

export class PartyModel {
  static async create(data: { name: string }) {
    const [party] = await db.insert(parties).values(data).returning();
    return party;
  }

  static async getActive() {
    return db.select().from(parties).where(eq(parties.isActive, true));
  }

  static async getById(id: number) {
    const [party] = await db.select().from(parties).where(eq(parties.id, id));
    return party;
  }
}

export class ChallengeModel {
  static async create(data: {
    content: string;
    category: string;
    difficulty: number;
    partyId: number;
  }) {
    const [challenge] = await db.insert(challenges).values(data).returning();
    return challenge;
  }

  static async getByParty(partyId: number) {
    return db
      .select()
      .from(challenges)
      .where(eq(challenges.partyId, partyId));
  }

  static async markCompleted(id: number) {
    const [challenge] = await db
      .update(challenges)
      .set({ completed: true })
      .where(eq(challenges.id, id))
      .returning();
    return challenge;
  }
}

export class StatsModel {
  static async create(data: { partyId: number; challengeId: number }) {
    const [stat] = await db.insert(stats).values(data).returning();
    return stat;
  }

  static async getPartyStats(partyId: number) {
    return db
      .select()
      .from(stats)
      .where(eq(stats.partyId, partyId))
      .innerJoin(challenges, eq(stats.challengeId, challenges.id));
  }
}