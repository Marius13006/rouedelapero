import React from 'react'
import { useRoute, useLocation } from 'wouter'
import { getChallengeText } from '@lib/challenges-utils'
import { useLanguage } from '@/contexts/LanguageContext'

export default function ResultPage(){
  const [match, params] = useRoute('/result/:mode/:id')
  const { lang } = useLanguage()
  const id = (params as any)?.id || ''
  const mode = (params as any)?.mode || ''

  const text = getChallengeText(id, lang as any)

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-yellow-100 to-yellow-50">
      <div className="bg-white rounded-xl p-6 shadow max-w-md w-full text-center">
        <h2 className="text-2xl font-bold mb-4">Résultat</h2>
        <p className="mb-6 text-lg">{text}</p>
        <div className="flex gap-2">
          <button onClick={()=> history.back()} className="flex-1 py-2 rounded border">Retour</button>
        </div>
      </div>
    </div>
  )
}
