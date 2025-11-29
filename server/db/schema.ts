import { pgTable, serial, text, boolean, timestamp, integer } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Table des parties
export const gameParties = pgTable('game_parties', {
  id: serial('id').primaryKey(),
  createdAt: timestamp('created_at').defaultNow(),
  targetChallenges: integer('target_challenges'),
  challengesCompletedCount: integer('challenges_completed_count').default(0),
  bonusUsed: boolean('bonus_used').default(false),
  isPremium: boolean('is_premium').default(false)
});

// Table des joueurs
export const players = pgTable('players', {
  id: serial('id').primaryKey(),
  gamePartyId: integer('game_party_id').references(() => gameParties.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  drinksCount: integer('drinks_count').default(0)
});

// Table des défis complétés
export const completedChallenges = pgTable('completed_challenges', {
  id: serial('id').primaryKey(),
  playerId: integer('player_id').references(() => players.id, { onDelete: 'cascade' }),
  challengeId: text('challenge_id').notNull(),
  completedAt: timestamp('completed_at').defaultNow()
});

// Relations
export const gamePartiesRelations = relations(gameParties, ({ many }) => ({
  players: many(players)
}));

export const playersRelations = relations(players, ({ one, many }) => ({
  gameParty: one(gameParties, {
    fields: [players.gamePartyId],
    references: [gameParties.id]
  }),
  completedChallenges: many(completedChallenges)
}));