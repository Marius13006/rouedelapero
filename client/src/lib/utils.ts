// client/src/lib/utils.ts
import type { Language } from '../i18n';
import { challengeTexts } from '../data/challenges'; // adapte si ton fichier est ailleurs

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

/** Récupère le texte d'un challenge standard ou custom, fallback lisible */
export function getChallengeText(challengeId: string, language: Language): string {
  // 1) défi standard
  const std = (challengeTexts as Record<string, Record<Language, string>>)[challengeId];
  if (std) return std[language] || std.fr;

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

/** Prépare les items affichés dans la roue : [{ id, text }] */
export function buildWheelItems(ids: string[], language: Language) {
  const customs = loadCustomChallenges();
  return ids.map(id => {
    const std = (challengeTexts as Record<string, Record<Language, string>>)[id];
    if (std) return { id, text: std[language] || std.fr };
    const c = customs[id];
    if (c) return { id, text: (c[language] || c.fr || c.en) as string };
    if (id.startsWith('custom_')) {
      const num = id.split('_')[1] || '';
      const fallbackText = {
        fr: `Défi personnalisé #${num}`,
        en: `Custom challenge #${num}`,
        es: `Desafío personalizado #${num}`,
        de: `Benutzerdefinierte Herausforderung #${num}`,
        it: `Sfida personalizzata #${num}`,
        pt: `Desafio personalizado #${num}`,
      }[language];
      return { id, text: fallbackText || `Custom challenge #${num}` };
    }
    return { id, text: id };
  });
}
