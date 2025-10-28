import { z } from "zod";

export type GameMode = 'friends' | 'family' | 'couple' | 'custom';

export interface Challenge {
  text: string;
  mode: GameMode;
}

export const challenges: Record<GameMode, Challenge[]> = {
  friends: [
    { text: "Raconte ta pire anecdote de soirée !", mode: 'friends' },
    { text: "Bois une gorgée les yeux fermés", mode: 'friends' },
    { text: "Imite quelqu'un autour de la table", mode: 'friends' },
    { text: "Fais un compliment à chacun", mode: 'friends' },
    { text: "Danse pendant 30 secondes", mode: 'friends' },
    { text: "Chante le refrain de ta chanson préférée", mode: 'friends' },
    { text: "Distribue 3 gorgées à qui tu veux", mode: 'friends' },
    { text: "Bois cul sec !", mode: 'friends' },
    { text: "Raconte un secret rigolo", mode: 'friends' },
    { text: "Fais le tour de la table en moonwalk", mode: 'friends' },
  ],
  family: [
    { text: "Raconte ton meilleur souvenir d'enfance", mode: 'family' },
    { text: "Imite un membre de la famille", mode: 'family' },
    { text: "Dis ce que tu apprécies chez chacun", mode: 'family' },
    { text: "Chante une chanson de ton enfance", mode: 'family' },
    { text: "Raconte une blague", mode: 'family' },
    { text: "Fais deviner un film en mimant", mode: 'family' },
    { text: "Trinque avec tout le monde", mode: 'family' },
    { text: "Raconte une anecdote drôle sur un proche", mode: 'family' },
    { text: "Fais un câlin à quelqu'un", mode: 'family' },
    { text: "Dis ton plat familial préféré et pourquoi", mode: 'family' },
  ],
  couple: [
    { text: "Fais un compliment romantique", mode: 'couple' },
    { text: "Raconte votre premier rendez-vous", mode: 'couple' },
    { text: "Embrasse ton partenaire", mode: 'couple' },
    { text: "Dis ce que tu aimes le plus chez l'autre", mode: 'couple' },
    { text: "Trinquez en vous regardant dans les yeux", mode: 'couple' },
    { text: "Raconte ton moment préféré ensemble", mode: 'couple' },
    { text: "Fais une déclaration d'amour", mode: 'couple' },
    { text: "Danse un slow ensemble", mode: 'couple' },
    { text: "Partagez votre verre", mode: 'couple' },
    { text: "Racontez comment vous vous êtes rencontrés", mode: 'couple' },
  ],
  custom: [
    { text: "Défi personnalisé - À toi de jouer !", mode: 'custom' },
    { text: "Invente ton propre défi !", mode: 'custom' },
    { text: "Crée un challenge unique !", mode: 'custom' },
    { text: "Sois créatif et surprends tout le monde !", mode: 'custom' },
    { text: "Ton imagination est la seule limite !", mode: 'custom' },
  ],
};

export interface PremiumState {
  isPremium: boolean;
}

export const premiumStateSchema = z.object({
  isPremium: z.boolean(),
});

export type InsertPremiumState = z.infer<typeof premiumStateSchema>;
