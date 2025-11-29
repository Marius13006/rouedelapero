import * as React from 'react'
import { getXP, getLevelFromXP } from '@/lib/gamification'

export default function XpProgress() {
  const [xp, setXp] = React.useState<number>(() => getXP())

  React.useEffect(() => {
    const onStorage = () => setXp(getXP())
    window.addEventListener('storage', onStorage)
    const t = setInterval(() => setXp(getXP()), 1000)
    return () => {
      window.removeEventListener('storage', onStorage)
      clearInterval(t)
    }
  }, [])

  const { level, xpForNext, xpInLevel } = getLevelFromXP(xp)
  const pct = Math.min(100, Math.round((xpInLevel / xpForNext) * 100))

  return (
    <div className="bg-white/10 rounded-lg p-3 text-left text-white/95 mb-4">
      <div className="flex items-center justify-between mb-2">
        <div>
          <div className="text-sm">Niveau {level}</div>
          <div className="text-xs text-white/80">{xpInLevel} / {xpForNext} XP</div>
        </div>
        <div className="text-sm font-semibold">{xp} XP</div>
      </div>
      <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
        <div className="h-3 bg-amber-400" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
