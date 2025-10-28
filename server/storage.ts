import { type PremiumState } from "@shared/schema";

export interface IStorage {
  getPremiumState(): Promise<PremiumState>;
  setPremiumState(isPremium: boolean): Promise<PremiumState>;
}

export class MemStorage implements IStorage {
  private premiumState: PremiumState;

  constructor() {
    this.premiumState = { isPremium: false };
  }

  async getPremiumState(): Promise<PremiumState> {
    return this.premiumState;
  }

  async setPremiumState(isPremium: boolean): Promise<PremiumState> {
    this.premiumState = { isPremium };
    return this.premiumState;
  }
}

export const storage = new MemStorage();
