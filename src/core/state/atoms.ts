import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import { z } from 'zod';

// Schémas de validation
const UserSchema = z.object({
  id: z.number(),
  name: z.string().min(2),
  preferences: z.object({
    language: z.enum(['fr', 'en']),
    theme: z.enum(['light', 'dark']),
  }),
});

const PartySchema = z.object({
  id: z.number(),
  name: z.string().min(3),
  isActive: z.boolean(),
  createdAt: z.string().datetime(),
  players: z.array(z.string()).min(2),
});

const GameStateSchema = z.object({
  currentChallenge: z.object({
    id: z.number(),
    content: z.string(),
    category: z.string(),
    difficulty: z.number().min(1).max(5),
  }).nullable(),
  activePlayer: z.string().nullable(),
  score: z.record(z.string(), z.number()),
});

// Types dérivés des schémas
type User = z.infer<typeof UserSchema>;
type Party = z.infer<typeof PartySchema>;
type GameState = z.infer<typeof GameStateSchema>;

// Atom pour les préférences utilisateur (persistant)
export const userPreferencesAtom = atomWithStorage<User['preferences']>('userPreferences', {
  language: 'fr',
  theme: 'light',
}, {
  // Validation à la lecture/écriture du storage
  serialize: (value) => {
    UserSchema.shape.preferences.parse(value);
    return JSON.stringify(value);
  },
  deserialize: (value) => {
    const parsed = JSON.parse(value);
    return UserSchema.shape.preferences.parse(parsed);
  },
});

// Atom pour la partie en cours (non persistant)
export const currentPartyAtom = atom<Party | null>(null);

// Atom dérivé pour vérifier si une partie est active
export const hasActivePartyAtom = atom((get) => {
  const party = get(currentPartyAtom);
  return party !== null && party.isActive;
});

// Atom pour l'état du jeu (avec validation)
export const gameStateAtom = atom<GameState>({
  currentChallenge: null,
  activePlayer: null,
  score: {},
});

// Atom pour la gestion des erreurs globales
export const errorAtom = atom<{
  message: string;
  code?: string;
  timestamp: number;
} | null>(null);

// Actions sécurisées
export const gameActions = atom(
  null,
  (get, set, action: {
    type: 'START_GAME' | 'END_GAME' | 'NEXT_CHALLENGE' | 'UPDATE_SCORE';
    payload?: any;
  }) => {
    try {
      switch (action.type) {
        case 'START_GAME': {
          const party = action.payload;
          PartySchema.parse(party);
          set(currentPartyAtom, party);
          set(gameStateAtom, {
            currentChallenge: null,
            activePlayer: party.players[0],
            score: Object.fromEntries(party.players.map(p => [p, 0])),
          });
          break;
        }
        case 'END_GAME': {
          set(currentPartyAtom, null);
          set(gameStateAtom, {
            currentChallenge: null,
            activePlayer: null,
            score: {},
          });
          break;
        }
        // Autres actions...
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        set(errorAtom, {
          message: 'Données invalides : ' + error.errors[0].message,
          code: 'VALIDATION_ERROR',
          timestamp: Date.now(),
        });
      } else {
        set(errorAtom, {
          message: 'Une erreur est survenue',
          timestamp: Date.now(),
        });
      }
      throw error;
    }
  }
);