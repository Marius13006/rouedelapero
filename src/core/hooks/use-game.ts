import { useQuery, useMutation } from '@tanstack/react-query';
import { useAtom, useAtomValue } from 'jotai';
import { currentPartyAtom, gameStateAtom, gameActions, userPreferencesAtom } from '../state/atoms';
import { cacheService } from '../services/cache-factory';
import { z } from 'zod';

// Schéma de validation pour les requêtes de partie
const PartyRequestSchema = z.object({
  name: z.string().min(3),
  players: z.array(z.string()).min(2),
});

// Hook sécurisé pour la création d'une partie
export function useCreateParty() {
  const [, dispatch] = useAtom(gameActions);

  return useMutation({
    mutationFn: async (data: z.infer<typeof PartyRequestSchema>) => {
      // Valider les données d'entrée
      const validated = PartyRequestSchema.parse(data);
      
      // Appel API sécurisé
      const response = await fetch('/api/parties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(validated),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la création de la partie');
      }

      return response.json();
    },
    onSuccess: (party) => {
      // Démarrer la partie de manière sécurisée via l'action
      dispatch({ type: 'START_GAME', payload: party });
      
      // Mettre en cache les données de la partie
      cacheService.set(`party:${party.id}`, party, { 
        ttl: 3600,
        namespace: 'parties'
      });
    },
  });
}

// Hook sécurisé pour charger une partie
export function useParty(id: number) {
  const preferences = useAtomValue(userPreferencesAtom);

  return useQuery({
    queryKey: ['party', id],
    queryFn: async () => {
      // Essayer d'abord le cache
      const cached = await cacheService.get(`party:${id}`, { namespace: 'parties' });
      if (cached) return cached;

      // Sinon, charger depuis l'API
      const response = await fetch(`/api/parties/${id}`);
      if (!response.ok) {
        throw new Error('Erreur lors du chargement de la partie');
      }

      const party = await response.json();
      
      // Mettre en cache
      await cacheService.set(`party:${id}`, party, {
        ttl: 3600,
        namespace: 'parties'
      });

      return party;
    },
    retry: 2,
    refetchOnWindowFocus: false,
    select: (data) => ({
      ...data,
      // Appliquer les préférences utilisateur
      language: preferences.language,
    }),
  });
}

// Hook sécurisé pour le state du jeu
export function useGameState() {
  const [gameState] = useAtom(gameStateAtom);
  const [currentParty] = useAtom(currentPartyAtom);
  const [, dispatch] = useAtom(gameActions);

  const nextChallenge = useMutation({
    mutationFn: async () => {
      if (!currentParty) throw new Error('Aucune partie en cours');

      const response = await fetch(`/api/parties/${currentParty.id}/challenge`);
      if (!response.ok) {
        throw new Error('Erreur lors du chargement du challenge');
      }

      return response.json();
    },
    onSuccess: (challenge) => {
      dispatch({
        type: 'NEXT_CHALLENGE',
        payload: challenge,
      });
    },
  });

  return {
    gameState,
    currentParty,
    nextChallenge: nextChallenge.mutate,
    isLoading: nextChallenge.isLoading,
    error: nextChallenge.error,
  };
}

// Hook pour la gestion sécurisée du score
export function useScore() {
  const [, dispatch] = useAtom(gameActions);
  const gameState = useAtomValue(gameStateAtom);

  const updateScore = useMutation({
    mutationFn: async ({ player, points }: { player: string; points: number }) => {
      const currentScore = gameState.score[player] || 0;
      const newScore = currentScore + points;

      // Valider les points
      if (points < -10 || points > 10) {
        throw new Error('Points invalides');
      }

      return { player, newScore };
    },
    onSuccess: (data) => {
      dispatch({
        type: 'UPDATE_SCORE',
        payload: data,
      });
    },
  });

  return {
    scores: gameState.score,
    updateScore: updateScore.mutate,
    isUpdating: updateScore.isLoading,
    error: updateScore.error,
  };
}