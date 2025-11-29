import { type PremiumState, type GameParty, type Player } from "@shared/schema";
import { PremiumQuestion, premiumQuestions } from "@shared/premium-questions";

export interface IStorage {
  getPremiumQuestion(id: string): Promise<PremiumQuestion | null>;
  getAllPremiumQuestions(): Promise<PremiumQuestion[]>;
  getPremiumState(): Promise<PremiumState>;
  setPremiumState(isPremium: boolean): Promise<PremiumState>;
  
  // Game party management
  createGameParty(players: Player[], targetChallenges?: number): Promise<GameParty>;
  getGameParty(id: string): Promise<GameParty | null>;
  updateGameParty(id: string, updates: Partial<GameParty>): Promise<GameParty>;
  deleteGameParty(id: string): Promise<void>;
  
  // Player management within a party
  updatePlayerDrinks(partyId: string, playerId: string, drinksCount: number): Promise<GameParty>;
  addChallengeToPlayer(partyId: string, playerId: string, challenge: string): Promise<GameParty>;
  incrementChallengeCount(partyId: string): Promise<GameParty>;
  markBonusUsed(partyId: string): Promise<GameParty>;
}

export class MemStorage implements IStorage {
  private premiumState: PremiumState;
  private gameParties: Map<string, GameParty>;
  private premiumQuestionsList: PremiumQuestion[];

  constructor() {
    this.premiumState = { isPremium: false };
    this.gameParties = new Map();
    this.premiumQuestionsList = premiumQuestions;
  }

  async getPremiumQuestion(id: string): Promise<PremiumQuestion | null> {
    return this.premiumQuestionsList.find(q => q.id === id) || null;
  }

  async getAllPremiumQuestions(): Promise<PremiumQuestion[]> {
    return this.premiumQuestionsList;
  }

  async getPremiumState(): Promise<PremiumState> {
    return this.premiumState;
  }

  async setPremiumState(isPremium: boolean): Promise<PremiumState> {
    this.premiumState = { isPremium };
    return this.premiumState;
  }

  async createGameParty(players: Player[], targetChallenges?: number): Promise<GameParty> {
    const id = `party_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const party: GameParty = {
      id,
      players,
      bonusUsed: false,
      currentPlayerIndex: 0,
      targetChallenges,
      challengesCompletedCount: 0,
      createdAt: new Date(),
    };
    this.gameParties.set(id, party);
    return party;
  }

  async getGameParty(id: string): Promise<GameParty | null> {
    return this.gameParties.get(id) || null;
  }

  async updateGameParty(id: string, updates: Partial<GameParty>): Promise<GameParty> {
    const party = this.gameParties.get(id);
    if (!party) {
      throw new Error(`Game party ${id} not found`);
    }
    const updated = { ...party, ...updates };
    this.gameParties.set(id, updated);
    return updated;
  }

  async deleteGameParty(id: string): Promise<void> {
    this.gameParties.delete(id);
  }

  async updatePlayerDrinks(partyId: string, playerId: string, drinksCount: number): Promise<GameParty> {
    const party = this.gameParties.get(partyId);
    if (!party) {
      throw new Error(`Game party ${partyId} not found`);
    }
    
    const playerIndex = party.players.findIndex(p => p.id === playerId);
    if (playerIndex === -1) {
      throw new Error(`Player ${playerId} not found in party`);
    }
    
    party.players[playerIndex].drinksCount = drinksCount;
    this.gameParties.set(partyId, party);
    return party;
  }

  async addChallengeToPlayer(partyId: string, playerId: string, challenge: string): Promise<GameParty> {
    const party = this.gameParties.get(partyId);
    if (!party) {
      throw new Error(`Game party ${partyId} not found`);
    }
    
    const playerIndex = party.players.findIndex(p => p.id === playerId);
    if (playerIndex === -1) {
      throw new Error(`Player ${playerId} not found in party`);
    }
    
    party.players[playerIndex].challengesCompleted.push(challenge);
    this.gameParties.set(partyId, party);
    return party;
  }

  async incrementChallengeCount(partyId: string): Promise<GameParty> {
    const party = this.gameParties.get(partyId);
    if (!party) {
      throw new Error(`Game party ${partyId} not found`);
    }
    
    party.challengesCompletedCount += 1;
    this.gameParties.set(partyId, party);
    return party;
  }

  async markBonusUsed(partyId: string): Promise<GameParty> {
    const party = this.gameParties.get(partyId);
    if (!party) {
      throw new Error(`Game party ${partyId} not found`);
    }
    
    party.bonusUsed = true;
    this.gameParties.set(partyId, party);
    return party;
  }
}

export const storage = new MemStorage();
