// client/src/lib/premium-state.ts
import type { PremiumState } from "@shared/schema";

export function loadPremiumState(): PremiumState {
  try {
    const stored = localStorage.getItem('premiumState');
    return stored ? JSON.parse(stored) : { isPremium: false };
  } catch (e) {
    console.warn('Error loading premium state:', e);
    return { isPremium: false };
  }
}

export function savePremiumState(state: PremiumState) {
  try {
    localStorage.setItem('premiumState', JSON.stringify(state));
  } catch (e) {
    console.warn('Error saving premium state:', e);
  }
}