import React from 'react'
import { useRoute, useLocation } from 'wouter'
import Wheel from '@components/Wheel'
import { buildWheelItems, friendsIds, familyIds, coupleIds, bonusIds, premiumIds } from '@lib/challenges-utils'
import { useLanguage } from '@/contexts/LanguageContext'

export default function WheelPage(){
  const [match, params] = useRoute('/wheel/:mode')
  const [, setLocation] = useLocation()
  const mode = (params as any)?.mode || 'friends'
  const { lang } = useLanguage()

  const ids = React.useMemo(()=>{
    if(mode==='friends') return friendsIds
    if(mode==='family') return familyIds
    if(mode==='couple') return coupleIds
    if(mode==='custom') return premiumIds
    return friendsIds
  },[mode])

  const items = React.useMemo(()=> buildWheelItems(ids, lang as any), [ids, lang])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-orange-500 to-red-600">
      <div className="bg-white rounded-xl p-6 shadow max-w-lg w-full">
        <h2 className="text-xl font-bold text-center mb-4">Mode: {mode}</h2>
        <Wheel items={items} onFinish={(it)=> setLocation(`/result/${mode}/${encodeURIComponent(it.id)}`)} />
      </div>
    </div>
  )
}
