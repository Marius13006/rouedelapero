// Clean minimal challenges database to restore compilation.
export type ChallengeCategory = 'drink' | 'action' | 'social' | 'game' | 'performance';
export type GameMode = 'friends' | 'family' | 'couple' | 'custom';

export interface Challenge {
  id: string;
  texts: { fr: string; en: string; es?: string; de?: string; it?: string; pt?: string };
  category: ChallengeCategory;
  mode: GameMode | string;
  difficulty: number;
}

export const challengeDatabase: Challenge[] = [
  {
    id: 'friends_1',
    texts: { fr: 'Dis quelque chose de sympa.', en: 'Say something nice.' },
    category: 'social',
    mode: 'friends',
    difficulty: 1,
  },
  {
    id: 'friends_2',
    texts: { fr: "Fais un compliment sincère à la personne à ta droite.", en: 'Give a sincere compliment to the person on your right.' },
    category: 'social',
    mode: 'friends',
    difficulty: 1,
  },
  {
    id: 'couple_1',
    texts: { fr: "Partage la chose la plus romantique que tu aies faite.", en: "Share the most romantic thing you've ever done." },
    category: 'social',
    mode: 'couple',
    difficulty: 1,
  },
  {
    id: 'couple_2',
    texts: { fr: "Donne un compliment sincère à ton/ta partenaire en un mot.", en: 'Give your partner a sincere compliment in one word.' },
    category: 'social',
    mode: 'couple',
    difficulty: 1,
  },
  {
    id: 'family_1',
    texts: { fr: "Raconte une tradition familiale que tu aimes.", en: 'Tell a family tradition you like.' },
    category: 'social',
    mode: 'family',
    difficulty: 1,
  },
  {
    id: 'family_2',
    texts: { fr: 'Chantez un petit refrain ensemble.', en: 'Sing a short chorus together.' },
    category: 'performance',
    mode: 'family',
    difficulty: 1,
  },
];

export function getChallengeById(id: string): Challenge | undefined {
  return challengeDatabase.find((challenge) => challenge.id === id);
}

export function getChallengesByMode(mode: Challenge['mode']): Challenge[] {
  return challengeDatabase.filter((challenge) => challenge.mode === mode);
}

export function getChallengeText(challengeId: string, language: keyof Challenge['texts'] = 'fr'): string {
  const challenge = getChallengeById(challengeId);
  if (!challenge) return challengeId;
  return challenge.texts[language] || challenge.texts.fr;
}
