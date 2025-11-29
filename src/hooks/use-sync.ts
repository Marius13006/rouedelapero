import { useEffect } from 'react';
import { useAtom } from 'jotai';
import { currentGamePartyAtom } from '@/state/atoms';
import type { GameParty } from '@shared/schema';

const SYNC_INTERVAL = 5000; // 5 secondes

export function useSyncGameParty() {
  const [gameParty] = useAtom(currentGamePartyAtom);

  useEffect(() => {
    if (!gameParty) return;

    const syncWithServer = async () => {
      try {
        // Synchroniser avec le serveur
        const response = await fetch(`/api/party/${gameParty.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(gameParty)
        });

        if (!response.ok) {
          throw new Error('Sync failed');
        }

        const updatedParty: GameParty = await response.json();
        console.log('Game party synced with server:', updatedParty);
      } catch (error) {
        console.error('Failed to sync game party:', error);
        // Ajouter à la file d'attente de synchronisation pour réessayer plus tard
        addToSyncQueue(gameParty);
      }
    };

    const intervalId = setInterval(syncWithServer, SYNC_INTERVAL);
    return () => clearInterval(intervalId);
  }, [gameParty]);
}

// File d'attente de synchronisation
const syncQueue: GameParty[] = [];

function addToSyncQueue(party: GameParty) {
  if (!syncQueue.some(p => p.id === party.id)) {
    syncQueue.push(party);
  }
}

export function useProcessSyncQueue() {
  useEffect(() => {
    const processSyncQueue = async () => {
      if (syncQueue.length === 0 || !navigator.onLine) return;

      const party = syncQueue[0];
      try {
        const response = await fetch(`/api/party/${party.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(party)
        });

        if (response.ok) {
          syncQueue.shift(); // Retirer de la file d'attente si succès
        }
      } catch (error) {
        console.error('Failed to process sync queue:', error);
      }
    };

    const intervalId = setInterval(processSyncQueue, SYNC_INTERVAL);
    return () => clearInterval(intervalId);
  }, []);
}