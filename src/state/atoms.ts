import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import type { GameParty, PremiumState } from '@shared/schema';

// Atoms persistants (localStorage)
export const premiumStateAtom = atomWithStorage<PremiumState>('premiumState', { isPremium: false });
export const currentGamePartyAtom = atomWithStorage<GameParty | null>('currentGameParty', null);
export const currentLanguageAtom = atomWithStorage<string>('language', 'fr');

// Atoms dérivés et calculés
export const isGameInProgressAtom = atom((get) => {
  const party = get(currentGamePartyAtom);
  return party !== null;
});

export const currentPlayerAtom = atom((get) => {
  const party = get(currentGamePartyAtom);
  if (!party) return null;
  return party.players[party.currentPlayerIndex];
});

// Actions
export const updateGamePartyAtom = atom(
  null,
  (get, set, updates: Partial<GameParty>) => {
    const current = get(currentGamePartyAtom);
    if (!current) return;
    set(currentGamePartyAtom, { ...current, ...updates });
  }
);

export const incrementChallengeCountAtom = atom(
  null,
  (get, set) => {
    const current = get(currentGamePartyAtom);
    if (!current) return;
    set(currentGamePartyAtom, {
      ...current,
      challengesCompletedCount: current.challengesCompletedCount + 1
    });
  }
);

export const nextPlayerAtom = atom(
  null,
  (get, set) => {
    const current = get(currentGamePartyAtom);
    if (!current) return;
    set(currentGamePartyAtom, {
      ...current,
      currentPlayerIndex: (current.currentPlayerIndex + 1) % current.players.length
    });
  }
);

export const addPlayerChallengeAtom = atom(
  null,
  (get, set, { playerId, challengeId }: { playerId: string; challengeId: string }) => {
    const current = get(currentGamePartyAtom);
    if (!current) return;
    
    set(currentGamePartyAtom, {
      ...current,
      players: current.players.map(p => 
        p.id === playerId 
          ? { ...p, challengesCompleted: [...p.challengesCompleted, challengeId] }
          : p
      )
    });
  }
);