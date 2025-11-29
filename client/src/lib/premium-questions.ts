export interface PremiumQuestion {
  id: string;
  text: string;
  tags?: string[];
  enabled?: boolean;
}

const STORAGE_KEY = 'roue_apero_premium_questions_v1'

function generateDefaults(count = 200): PremiumQuestion[] {
  const out: PremiumQuestion[] = []
  for (let i = 1; i <= count; i++) {
    out.push({
      id: `custom_premium_${i}`,
      text: `Question premium #${i} — personnalisez le texte ici.`,
      tags: [],
      enabled: true,
    })
  }
  return out
}

export function loadPremiumQuestions(): PremiumQuestion[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const defaults = generateDefaults(200)
      savePremiumQuestions(defaults)
      return defaults
    }
    const parsed = JSON.parse(raw) as PremiumQuestion[]
    // If parsed is empty, seed defaults
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const defaults = generateDefaults(200)
      savePremiumQuestions(defaults)
      return defaults
    }
    return parsed
  } catch (e) {
    const defaults = generateDefaults(200)
    savePremiumQuestions(defaults)
    return defaults
  }
}

export function savePremiumQuestions(items: PremiumQuestion[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (e) {
    console.warn('Error saving premium questions', e)
  }
}

export function getAllPremiumQuestions(): PremiumQuestion[] {
  return loadPremiumQuestions()
}

export function addPremiumQuestion(q: Omit<PremiumQuestion, 'id'>): PremiumQuestion {
  const list = loadPremiumQuestions()
  const id = `custom_premium_${Date.now()}`
  const item: PremiumQuestion = { id, ...q }
  list.push(item)
  savePremiumQuestions(list)
  return item
}

export function updatePremiumQuestion(id: string, partial: Partial<PremiumQuestion>): PremiumQuestion | null {
  const list = loadPremiumQuestions()
  const idx = list.findIndex((x) => x.id === id)
  if (idx === -1) return null
  list[idx] = { ...list[idx], ...partial }
  savePremiumQuestions(list)
  return list[idx]
}

export function deletePremiumQuestion(id: string): boolean {
  const list = loadPremiumQuestions()
  const filtered = list.filter((x) => x.id !== id)
  if (filtered.length === list.length) return false
  savePremiumQuestions(filtered)
  return true
}

export function importPremiumQuestions(items: PremiumQuestion[]) {
  // Overwrite storage with provided items (validate shape minimally)
  const cleaned = items.map((it, i) => ({ id: it.id || `imp_${Date.now()}_${i}`, text: it.text || '', tags: it.tags || [], enabled: typeof it.enabled === 'boolean' ? it.enabled : true }))
  savePremiumQuestions(cleaned)
}

export function exportPremiumQuestions(): string {
  return JSON.stringify(loadPremiumQuestions(), null, 2)
}
