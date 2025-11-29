import * as React from 'react'
import { getAchievements } from '@/lib/gamification'

export default function Achievements() {
  const [items, setItems] = React.useState(() => getAchievements())

  React.useEffect(() => {
    const t = setInterval(() => setItems(getAchievements()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="bg-white/6 rounded-lg p-3 text-left text-white/95 mt-3">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm font-semibold">Succès</div>
        <div className="text-xs text-white/80">{items.filter(i => i.unlockedAt).length}/{items.length}</div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {items.map((a) => (
          <div key={a.id} className={`p-2 rounded-md text-center ${a.unlockedAt ? 'bg-amber-400 text-black' : 'bg-white/10 text-white/70'}`}>
            <div className="text-xs font-semibold">{a.title}</div>
            <div className="text-[10px] mt-1">{a.unlockedAt ? new Date(a.unlockedAt).toLocaleDateString() : 'Locked'}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
