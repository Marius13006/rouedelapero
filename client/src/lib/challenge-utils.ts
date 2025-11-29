// client/src/lib/challenge-utils.ts
import type { Language } from './i18n';
import { challengeTexts } from './challenges-i18n';

type CustomMap = Record<string, Partial<Record<Language, string>>>;

/** Charge les custom depuis localStorage (format attendu) */
export function loadCustomChallenges(): CustomMap {
  try {
    const raw = localStorage.getItem('customChallenges');
    return raw ? (JSON.parse(raw) as CustomMap) : {};
  } catch (e) {
    console.warn('Erreur loadCustomChallenges', e);
    return {};
  }
}

/** Sauvegarde la map custom dans localStorage */
export function saveCustomChallenges(map: CustomMap) {
  try {
    localStorage.setItem('customChallenges', JSON.stringify(map));
  } catch (e) {
    console.warn('Erreur saveCustomChallenges', e);
  }
}

/** Crée ou met à jour un custom (ex: id = 'custom_24') */
export function upsertCustomChallenge(id: string, translations: Partial<Record<Language, string>>) {
  const map = loadCustomChallenges();
  map[id] = { ...(map[id] || {}), ...translations };
  saveCustomChallenges(map);
}

/** Supprime un custom */
export function removeCustomChallenge(id: string) {
  const map = loadCustomChallenges();
  if (map[id]) {
    delete map[id];
    saveCustomChallenges(map);
  }
}

/** Construit les éléments de la roue à partir des défis disponibles */
export function buildWheelItems(challenges: string[], language: Language): string[] {
  return challenges.map(id => getChallengeTextWithCustom(id, language));
}

/** Récupère le texte d'un challenge standard ou custom, fallback lisible */
export function getChallengeTextWithCustom(challengeId: string, language: Language): string {
  // 1) défi standard ou premium
  const text = (challengeTexts as Record<string, Record<Language, string>>)[challengeId];
  if (text) return text[language] || text.fr;

  // 2) défi custom (localStorage)
  const customs = loadCustomChallenges();
  const custom = customs[challengeId];
  if (custom) return (custom[language] || custom.fr || custom.en) as string;

  // 3) fallback lisible (évite d'afficher l'ID brut)
  console.warn(`Challenge ID not found: ${challengeId}`);
  const fallback: Record<Language, string> = {
    fr: 'Défi personnalisé',
    en: 'Custom challenge',
    es: 'Desafío personalizado',
    de: 'Benutzerdefinierte Herausforderung',
    it: 'Sfida personalizzata',
    pt: 'Desafio personalizado',
  };
  if (challengeId.startsWith('custom_')) {
    const num = challengeId.split('_')[1] || '';
    return `${fallback[language] || 'Custom challenge'} #${num}`;
  }
  return fallback[language] || 'Custom challenge';
}
