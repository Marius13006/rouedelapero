import React from 'react'
import { motion } from 'framer-motion'
import type { WheelItem } from '@lib/challenges-utils'

export default function Wheel({ items, onFinish }:{items:WheelItem[], onFinish:(item:WheelItem)=>void}){
  const [rotation, setRotation] = React.useState(0)
  const [spinning, setSpinning] = React.useState(false)

  const spin = () => {
    if (spinning || items.length===0) return
    setSpinning(true)
    const chosen = Math.floor(Math.random() * items.length)
    const spins = 5 + Math.floor(Math.random()*4)
    const extra = (360 / items.length) * chosen + (Math.random()* (360/items.length))
    const newRot = rotation + spins*360 + extra
    setRotation(newRot)

    // animation duration
    setTimeout(()=>{
      setSpinning(false)
      onFinish(items[chosen])
    }, 3500)
  }

  const sectorAngle = 360 / Math.max(1, items.length)

  return (
    <div className="flex flex-col items-center">
      <div className="relative wheel">
        <div className="arrow-indicator">
          <div className="text-center text-white font-bold">▼</div>
        </div>
        <motion.div
          className="wheel-sectors"
          style={{ transform: `rotate(${rotation}deg)` }}
          transition={{ type: 'tween', duration: 3.5, ease: [0.17, 0.67, 0.12, 0.99] }}
        >
          {/* simple circular band with colored sectors */}
          {items.map((it, idx)=>{
            const angle = idx * sectorAngle
            const color = `hsl(${(idx/items.length)*360} 80% 60%)`
            return (
              <div key={it.id} style={{
                position:'absolute',
                width: '100%',
                height: '100%',
                transformOrigin: '50% 50%',
                transform: `rotate(${angle}deg)`,
                clipPath: `polygon(50% 50%, 100% 0, 100% 100%)`
              }}>
                <div style={{background: color, width:'100%', height:'100%', opacity:0.95, display:'flex', alignItems:'flex-start', justifyContent:'center', paddingTop:20}}>
                  <div style={{transform:`rotate(${sectorAngle/2}deg)`, width: '60%', textAlign:'center', color:'white', fontWeight:700}}>{it.text}</div>
                </div>
              </div>
            )
          })}

          <div className="wheel-center">SPIN</div>
        </motion.div>
      </div>

      <div className="mt-6 w-72">
        <button onClick={spin} disabled={spinning} className={`w-full py-3 rounded-2xl ${spinning? 'bg-gray-300':'bg-yellow-500 hover:bg-yellow-600'} text-white font-bold`}>
          {spinning? 'Tourne...' : 'Lancer la roue'}
        </button>
      </div>
    </div>
  )
}
