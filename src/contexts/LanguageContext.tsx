import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import challengeTexts from '@data/challenges'

export type Language = 'fr'|'en'|'es'|'de'|'it'|'pt'

const DEFAULT: Language = 'fr'

const translations: Record<string, Record<string,string>> = {
  home: {
    title: 'La Roue de l\'Apéro',
    subtitle: 'Choisis un mode et lance la roue',
  },
  wheel: {
    spinButton: 'Lancer la roue',
    spinning: 'La roue tourne...'
  },
  result: {
    title: 'Résultat'
  },
  common: {
    loading: 'Chargement...'
  }
}

interface LanguageContextType {
  lang: Language
  setLang: (l: Language) => void
  t: typeof translations
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }:{children:ReactNode}){
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === 'undefined') return DEFAULT
    const raw = localStorage.getItem('lang') as Language | null
    return raw || DEFAULT
  })

  useEffect(()=>{
    localStorage.setItem('lang', lang)
  },[lang])

  const setLang = (l: Language)=> setLangState(l)

  return (
    <LanguageContext.Provider value={{lang, setLang, t: translations}}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(){
  const ctx = useContext(LanguageContext)
  if(!ctx) throw new Error('useLanguage must be inside LanguageProvider')
  return ctx
}
