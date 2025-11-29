import * as React from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'

type WheelItem = { id: string; text: string }

export default function Wheel({ items, spinTrigger = 0, onFinish }:{items:WheelItem[], spinTrigger?:number, onFinish:(item:WheelItem)=>void}){
  const [rotation, setRotation] = React.useState(0)
  const [spinning, setSpinning] = React.useState(false)
  const [selected, setSelected] = React.useState<string | null>(null)
  const [currentLabel, setCurrentLabel] = React.useState<string>('')
  const [localTrigger, setLocalTrigger] = React.useState(0)
  // controls removed; using motion values rot/scaleMv
  const sectorAngle = 360 / Math.max(1, items.length)
  const lastTrigger = React.useRef(0)

  // simple inline SVG icons (stylized) to use in slices
  const ICON_SVGS = [
    // beer mug
    <g key="beer">
      <rect x={-6} y={-6} width={12} height={14} rx={2} fill="#fff" opacity={0.9} />
      <rect x={6} y={-2} width={4} height={8} rx={2} fill="#fff" opacity={0.85} />
      <circle cx={-2} cy={-4} r={1.2} fill="#f6d365" />
    </g>,
    // cocktail glass
    <g key="cocktail">
      <path d="M-6 -2 L6 -2 L0 8 Z" fill="#fff" opacity={0.95} />
      <rect x={-1} y={8} width={2} height={6} rx={1} fill="#fff" opacity={0.9} />
    </g>,
    // party popper (star)
    <g key="star">
      <polygon points="0,-8 2,-2 8,-2 3,2 5,8 0,4 -5,8 -3,2 -8,-2 -2,-2" fill="#fff" />
    </g>,
    // pizza slice (triangle + toppings)
    <g key="pizza">
      <path d="M0,-9 L7,8 L-7,8 Z" fill="#fff" opacity={0.95} />
      <circle cx={0} cy={0} r={1.1} fill="#f59e0b" />
      <circle cx={3} cy={3} r={0.9} fill="#f59e0b" />
    </g>,
    // dice (square + dots)
    <g key="dice">
      <rect x={-6} y={-6} width={12} height={12} rx={2} fill="#fff" />
      <circle cx={-3} cy={-3} r={1.1} fill="#111" />
      <circle cx={3} cy={3} r={1.1} fill="#111" />
    </g>,
    // target
    <g key="target">
      <circle cx={0} cy={0} r={6} fill="#fff" />
      <circle cx={0} cy={0} r={3} fill="#111" />
    </g>,
    // music note
    <g key="music">
      <path d="M3 -6 v8 a2 2 0 0 1 -2 2 a2 2 0 0 1 -2 -2 v-6" stroke="#fff" strokeWidth={1.5} fill="none" strokeLinecap="round" />
      <circle cx={3} cy={4} r={1.2} fill="#fff" />
    </g>,
    // heart
    <g key="heart">
      <path d="M0,2 C-4,-2 -6,-1 -6,1 C-6,4 -2,6 0,8 C2,6 6,4 6,1 C6,-1 4,-2 0,2 Z" fill="#fff" />
    </g>,
    // trophy
    <g key="trophy">
      <rect x={-5} y={-6} width={10} height={8} rx={2} fill="#fff" />
      <rect x={-3} y={2} width={6} height={3} rx={1} fill="#fff" />
    </g>,
    // confetti
    <g key="confetti">
      <circle cx={-3} cy={-3} r={1.1} fill="#fff" />
      <rect x={2} y={-4} width={1.6} height={3} fill="#fff" transform="rotate(25 2 -4)" />
    </g>
  ]

  // lightweight audio helpers (WebAudio)
  const audioRef = React.useRef<AudioContext | null>(null)
  function ensureAudio(){
    if (audioRef.current) return audioRef.current
    try{
      const ac = new (window.AudioContext || (window as any).webkitAudioContext)()
      audioRef.current = ac
      return ac
    }catch(e){
      return null
    }
  }

  const [tickPulse, setTickPulse] = React.useState(false)

  function playTick(){
    const ac = ensureAudio(); if(!ac) return
    const o = ac.createOscillator(); const g = ac.createGain()
    o.type = 'square'; o.frequency.value = 1200
    g.gain.value = 0.002
    o.connect(g); g.connect(ac.destination)
    o.start(); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.06)
    setTimeout(()=>{ try{ o.stop() }catch(e){} }, 90)
    // short UI pulse for slice icons
    setTickPulse(true)
    window.setTimeout(()=> setTickPulse(false), 140)
  }

  function playFinal(){
    const ac = ensureAudio(); if(!ac) return
    const o = ac.createOscillator(); const g = ac.createGain()
    o.type = 'sine'; o.frequency.value = 880
    g.gain.value = 0.03
    o.connect(g); g.connect(ac.destination)
    o.start(); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.6)
    setTimeout(()=>{ try{ o.stop() }catch(e){} }, 700)
  }

  function vibrate(pattern:number|number[]){ if(navigator?.vibrate) navigator.vibrate(pattern as any) }

  // Motion values for rotation and scale so we can counter-rotate icons
  const rot = useMotionValue(0)
  const scaleMv = useMotionValue(1)
  const counter = useTransform(rot, (v) => -v)

  // expose a readable label while spinning (and final label when selected)
  React.useEffect(()=>{
    // subscribe to rot changes to compute which item is currently under the pointer
    const unsubscribe = rot.onChange((v)=>{
      if(items.length === 0) return
      // compute index according to wheel geometry (see code that computes midAngle)
      // raw index formula derived from midAngle + rot === -90
      const raw = (-v - sectorAngle/2) / sectorAngle
      let idx = Math.round(raw)
      idx = ((idx % items.length) + items.length) % items.length
      const label = items[idx]?.text || ''
      setCurrentLabel(label)
    })
    return ()=> unsubscribe()
  }, [rot, items, sectorAngle])

  // Handle spin trigger
  React.useEffect(()=>{
    const current = Math.max(spinTrigger, localTrigger)
    if(current <= lastTrigger.current) return
    lastTrigger.current = current
    if(items.length === 0) return

    setSelected(null)
    setSpinning(true)

    const chosen = Math.floor(Math.random()*items.length)
    const spins = 5 + Math.floor(Math.random()*4)
    const centerAngle = (chosen * sectorAngle) + sectorAngle/2
    const extra = 360 - (centerAngle % 360)
    const target = rotation + spins*360 + extra + (Math.random()* (sectorAngle*0.6) - sectorAngle*0.3)

    // animate rotation and scale using framer-motion's animate helper
    animate(rot, target, { duration: 3.8, ease: [0.17, 0.67, 0.12, 0.99] })
    animate(scaleMv, [1,1.02,1], { duration: 3.8 })

    // ticks frequency evolves with speed: simplified as fixed interval here for clarity
    const tickInterval = 100
    let tickTimer: number | null = null
    tickTimer = window.setInterval(()=>{ playTick(); vibrate(6) }, tickInterval)

    const finishTimer = window.setTimeout(()=>{
      if(tickTimer) { clearInterval(tickTimer); tickTimer = null }
      setRotation(target % 360)
      setSpinning(false)
      setSelected(items[chosen].id)
      playFinal(); vibrate([40,20,40])
      onFinish(items[chosen])
    }, 3800)

    return ()=>{ if(tickTimer) clearInterval(tickTimer); clearTimeout(finishTimer) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spinTrigger, localTrigger])

  // startSpin from center click (increments localTrigger)
  function startSpinLocal(){
    if(spinning) return
    setLocalTrigger((s) => s + 1)
  }

  // visual helpers
  const size = 380
  const r = 170 // svg radius
  const cx = r + 12
  const cy = r + 12
  const iconRadius = 18
  const iconScale = iconRadius / 14
  const iconTextSize = 16
  const centerOuter = 64
  const centerMid = 56
  const centerGloss = 52
  const centerInner = 34

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{width:size, height:size}}>
        {/* current label overlay (shows current challenge text while spinning) */}
        <motion.div className="absolute left-1/2 top-6 -translate-x-1/2 z-20 w-[85%] text-center pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: currentLabel ? 1 : 0, y: currentLabel ? 0 : -6 }}
            transition={{ duration: 0.18 }}
            className="bg-white/90 text-gray-900 text-sm md:text-base font-semibold px-3 py-2 rounded-full shadow-lg mx-auto overflow-hidden whitespace-nowrap text-ellipsis max-w-full"
          >
            {currentLabel}
          </motion.div>
        </motion.div>
        {/* Pointer */}
        <div style={{position:'absolute', left:'50%', top:-22, transform:'translateX(-50%)'}}>
          <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[36px] border-t-white wheel-pointer" />
        </div>

          <motion.svg viewBox={`0 0 ${2*r+20} ${2*r+20}`} style={{width:'100%', height:'100%', rotate: rot, scale: scaleMv}}>
          <defs>
            <radialGradient id="wheelGloss" cx="30%" cy="30%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
              <stop offset="60%" stopColor="rgba(255,255,255,0.02)" />
            </radialGradient>
            <filter id="dropShadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000" floodOpacity="0.25" />
            </filter>
            <style>{`
              .slice-icon { transform-origin: center; transition: transform 120ms ease; }
              .slice-icon.pulse { transform: translateY(-6px) scale(1.05); }
            `}</style>
          </defs>

          <g transform={`translate(${cx},${cy})`} filter="url(#dropShadow)">
            {/* sectors */}
            {items.map((it, idx)=>{
              const start = (idx * sectorAngle) - 90
              const end = start + sectorAngle
              const large = sectorAngle > 180 ? 1 : 0
              const x1 = r * Math.cos((Math.PI/180) * start)
              const y1 = r * Math.sin((Math.PI/180) * start)
              const x2 = r * Math.cos((Math.PI/180) * end)
              const y2 = r * Math.sin((Math.PI/180) * end)
              const hue = Math.round((idx/items.length)*360)
              const color = `hsl(${hue} 85% 50%)`
              const darker = `hsl(${hue} 60% 30%)`
              const midAngle = (start + end)/2
              const textRadius = r * 0.56
              const textX = textRadius * Math.cos((Math.PI/180) * midAngle)
              const textY = textRadius * Math.sin((Math.PI/180) * midAngle)
              // make text upright
              const rotateText = (midAngle + 90) % 360
              const textRotation = rotateText > 180 ? rotateText - 180 : rotateText

              return (
                <g key={it.id}>
                  <path d={`M0 0 L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`} fill={`url(#grad-${idx})`} stroke="#ffffff55" strokeWidth={0.6} />
                  {/* gradient per slice via inline defs (cheap) */}
                  <defs>
                    <linearGradient id={`grad-${idx}`} x1="0%" x2="100%">
                      <stop offset="0%" stopColor={color} stopOpacity="1" />
                      <stop offset="100%" stopColor={darker} stopOpacity="1" />
                    </linearGradient>
                  </defs>

                  {/* separator line */}
                  <line x1={x1} y1={y1} x2={(x1*0.92)} y2={(y1*0.92)} stroke="#00000033" strokeWidth={0.8} />

                  {/* small icon only (emoji by default) */}
                  <g transform={`translate(${textX},${textY})`} className={tickPulse ? 'slice-icon pulse' : 'slice-icon'}>
                    <circle cx={0} cy={0} r={iconRadius} fill="#ffffff12" stroke="#ffffff22" />
                    {/* render inline SVG icon, counter-rotated via motion.g */}
                    <motion.g style={{ rotate: counter }} transform={`scale(${iconScale})`}>
                      {ICON_SVGS[idx % ICON_SVGS.length]}
                    </motion.g>
                  </g>
                </g>
              )
            })}

            {/* center glossy button */}
            <g onClick={startSpinLocal} style={{cursor:'pointer'}}>
              <circle cx={0} cy={0} r={centerOuter} fill="#111" opacity={0.06} />
              <circle cx={0} cy={0} r={centerMid} fill="#fff" />
              <circle cx={0} cy={0} r={centerGloss} fill="url(#wheelGloss)" opacity={0.35} />
              <circle cx={0} cy={0} r={centerInner} fill="#ffcf4d" stroke="#f0b62a" strokeWidth={2} />
              <text x={0} y={0} textAnchor="middle" dominantBaseline="middle" style={{fontWeight:900, fontSize:16}} fill="#111">GO</text>
            </g>
          </g>
        </motion.svg>
      </div>
      
    </div>
  )
}
