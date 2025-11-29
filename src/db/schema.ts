import { drizzle } from 'drizzle-orm/node-postgres';
import { pgTable, serial, text, timestamp, boolean, integer } from 'drizzle-orm/pg-core';

export const parties = pgTable('parties', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  isActive: boolean('is_active').default(true).notNull(),
});

export const challenges = pgTable('challenges', {
  id: serial('id').primaryKey(),
  content: text('content').notNull(),
  category: text('category').notNull(),
  difficulty: integer('difficulty').notNull(),
  partyId: integer('party_id').references(() => parties.id),
  completed: boolean('completed').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const stats = pgTable('stats', {
  id: serial('id').primaryKey(),
  partyId: integer('party_id').references(() => parties.id),
  challengeId: integer('challenge_id').references(() => challenges.id),
  completedAt: timestamp('completed_at').defaultNow().notNull(),
});