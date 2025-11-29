import { z } from "zod";
import { challenges } from "./schema";

export interface PremiumQuestion {
  id: string;
  text: string;
  category: string;
  difficultyLevel: number;
}

export const premiumQuestionSchema = z.object({
  id: z.string(),
  text: z.string(),
  category: z.string(),
  difficultyLevel: z.number().min(1).max(5)
});

export const premiumQuestions: PremiumQuestion[] = [
  {
    id: 'custom_1',
    text: "Fais boire la personne la plus âgée du groupe",
    category: "social",
    difficultyLevel: 1
  },
  {
    id: 'custom_2',
    text: "Invente une règle que tout le monde doit suivre jusqu'à la fin de la partie",
    category: "règles",
    difficultyLevel: 2
  },
  {
    id: 'custom_3',
    text: "Distribue 3 gorgées comme tu veux",
    category: "distribution",
    difficultyLevel: 1
  },
  {
    id: 'custom_4',
    text: "Raconte ta pire soirée, les autres votent si c'est crédible. Si non, tu bois 2 gorgées",
    category: "histoire",
    difficultyLevel: 3
  },
  {
    id: 'custom_5',
    text: "Mime un animal, le premier qui devine distribue 2 gorgées",
    category: "mime",
    difficultyLevel: 2
  },
  // Ajout de questions jusqu'à custom_100
  // ... ajoutez plus de questions ici selon vos besoins
];