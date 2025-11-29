import { challengeTexts, friendsIds, familyIds, coupleIds, bonusIds, premiumIds, Language } from '@data/challenges'

export type WheelItem = { id: string; text: string }

const LOCAL_KEY = 'customChallenges'

type CustomMap = Record<string, Partial<Record<Language, string>>>;

export function loadCustomChallenges(): CustomMap {
  try {
    const raw = localStorage.getItem(LOCAL_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch (e) {
    console.warn('loadCustomChallenges', e)
    return {}
  }
}

export function saveCustomChallenges(map: CustomMap) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(map))
  } catch (e) {
    console.warn('saveCustomChallenges', e)
  }
}

export function upsertCustomChallenge(id: string, translations: Partial<Record<Language, string>>) {
  const map = loadCustomChallenges()
  map[id] = { ...(map[id] || {}), ...translations }
  saveCustomChallenges(map)
}

export function removeCustomChallenge(id: string) {
  const map = loadCustomChallenges()
  if (map[id]) {
    delete map[id]
    saveCustomChallenges(map)
  }
}

export function getChallengeText(id: string, lang: Language): string {
  // 1) base texts
  const base = (challengeTexts as any)[id] as Partial<Record<Language,string>> | undefined
  if (base) return base[lang] || base.fr || Object.values(base)[0]

  // 2) custom
  const customs = loadCustomChallenges()
  const custom = customs[id]
  if (custom) return custom[lang] || custom.fr || Object.values(custom)[0]

  // 3) fallback
  return `#${id}`
}

export function buildWheelItems(ids: string[], lang: Language): WheelItem[] {
  return ids.map(id => ({ id, text: getChallengeText(id, lang) }))
}

export { friendsIds, familyIds, coupleIds, bonusIds, premiumIds }
