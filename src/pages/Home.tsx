import React from 'react'
import { useLocation } from 'wouter'
import { friendsIds, familyIds, coupleIds } from '@data/challenges'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Home(){
  const [, setLocation] = useLocation()
  const { lang, setLang, t } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-orange-500 to-red-500">
      <div className="max-w-md w-full text-center text-white">
        <h1 className="text-4xl font-extrabold mb-3">{t.home.title}</h1>
        <p className="mb-6">{t.home.subtitle}</p>

        <div className="space-y-4">
          <button onClick={()=>setLocation('/wheel/friends')} className="w-full py-4 bg-white text-orange-600 rounded-2xl font-bold">Amis · {friendsIds.length}</button>
          <button onClick={()=>setLocation('/wheel/family')} className="w-full py-4 bg-white text-orange-600 rounded-2xl font-bold">Famille · {familyIds.length}</button>
          <button onClick={()=>setLocation('/wheel/couple')} className="w-full py-4 bg-white text-orange-600 rounded-2xl font-bold">Couple · {coupleIds.length}</button>
          <button onClick={()=>setLocation('/custom')} className="w-full py-4 bg-yellow-400 text-white rounded-2xl font-bold">Premium / Custom</button>
        </div>

        <div className="mt-6 flex gap-2 justify-center">
          {(['fr','en','es','de','it','pt'] as any).map((l:string)=> (
            <button key={l} onClick={()=>setLang(l)} className={`px-3 py-1 rounded ${lang===l? 'bg-white text-orange-600':'bg-white/30 text-white'}`}>{l}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
