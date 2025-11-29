export interface Achievement {
  id: string;
  title: string;
  description?: string;
  unlockedAt?: string | null;
}

export interface GamificationState {
  xp: number;
  achievements: Record<string, Achievement>;
}

const STORAGE_KEY = 'roue_apero_gamification_v1'

const defaultAchievements: Achievement[] = [
  { id: 'first_spin', title: 'Premier Spin', description: "Effectuez votre premier tour" },
  { id: 'five_spins', title: '5 Tours', description: "Effectuez 5 tours" },
  { id: 'party_starter', title: 'Initiateur de Soirée', description: "Créez une partie" },
]

function loadState(): GamificationState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) throw new Error('no state')
    const parsed = JSON.parse(raw) as GamificationState
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      achievements: parsed.achievements || defaultAchievements.reduce((acc, a) => ({ ...acc, [a.id]: { ...a, unlockedAt: null } }), {}),
    }
  } catch (e) {
    const seed: GamificationState = {
      xp: 0,
      achievements: defaultAchievements.reduce((acc, a) => ({ ...acc, [a.id]: { ...a, unlockedAt: null } }), {}),
    }
    saveState(seed)
    return seed
  }
}

function saveState(state: GamificationState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (e) {
    // ignore storage errors
  }
}

export function getXP(): number {
  return loadState().xp
}

export function getLevelFromXP(xp: number): { level: number; xpForNext: number; xpInLevel: number } {
  // Simple leveling formula: level n requires n*100 XP
  let level = 1
  let remaining = xp
  while (remaining >= level * 100) {
    remaining -= level * 100
    level += 1
  }
  const xpForNext = level * 100
  const xpInLevel = remaining
  return { level, xpForNext, xpInLevel }
}

export function addXP(points: number): { newXP: number; unlocked: string[] } {
  const state = loadState()
  state.xp = Math.max(0, state.xp + points)
  saveState(state)
  return { newXP: state.xp, unlocked: [] }
}

export function getAchievements(): Achievement[] {
  const state = loadState()
  return Object.values(state.achievements)
}

export function unlockAchievement(id: string): boolean {
  const state = loadState()
  const existing = state.achievements[id]
  if (!existing) return false
  if (existing.unlockedAt) return false
  existing.unlockedAt = new Date().toISOString()
  state.achievements[id] = existing
  saveState(state)
  return true
}

export function resetGamification() {
  const seed: GamificationState = {
    xp: 0,
    achievements: defaultAchievements.reduce((acc, a) => ({ ...acc, [a.id]: { ...a, unlockedAt: null } }), {}),
  }
  saveState(seed)
}

export function incrementSpinCountAndMaybeAchievements(): { spins: number; newlyUnlocked: string[] } {
  // lightweight spin counter stored as part of achievements metadata under 'meta_spins'
  const metaKey = 'meta_spins'
  const state = loadState()
  const meta = (state as any)._meta || {}
  const spins = (meta[metaKey] || 0) + 1
  meta[metaKey] = spins
  ;(state as any)._meta = meta
  const unlocked: string[] = []
  if (spins === 1) {
    if (unlockAchievement('first_spin')) unlocked.push('first_spin')
  }
  if (spins === 5) {
    if (unlockAchievement('five_spins')) unlocked.push('five_spins')
  }
  saveState(state)
  return { spins, newlyUnlocked: unlocked }
}
