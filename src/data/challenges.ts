export type Language = 'fr' | 'en' | 'es' | 'de' | 'it' | 'pt'

export interface ChallengeTextMap {
  [id: string]: Partial<Record<Language, string>>
}

// create simple placeholders for the base challenges
export const challengeTexts: ChallengeTextMap = {}

function add(kind: string, count: number, template: (lang: Language, n: number) => string) {
  for (let i = 1; i <= count; i++) {
    const id = `${kind}_${i}`
    challengeTexts[id] = {
      fr: template('fr', i),
      en: template('en', i),
      es: template('es', i),
      de: template('de', i),
      it: template('it', i),
      pt: template('pt', i),
    }
  }
}

add('friends', 10, (lang, n) => ({
  fr: `Fais ${n} gorgées`,
  en: `Take ${n} sips`,
  es: `Toma ${n} sorbos`,
  de: `Trinke ${n} Schlucke`,
  it: `Bevi ${n} sorsi`,
  pt: `Bebe ${n} goles`,
}[lang] as string))

add('family', 10, (lang, n) => ({
  fr: `Question famille #${n}`,
  en: `Family question #${n}`,
  es: `Pregunta familiar #${n}`,
  de: `Familienfrage #${n}`,
  it: `Domanda famiglia #${n}`,
  pt: `Pergunta família #${n}`,
}[lang] as string))

add('couple', 10, (lang, n) => ({
  fr: `Défi couple #${n}`,
  en: `Couple challenge #${n}`,
  es: `Reto pareja #${n}`,
  de: `Paar-Challenge #${n}`,
  it: `Sfida coppia #${n}`,
  pt: `Desafio casal #${n}`,
}[lang] as string))

// bonus
challengeTexts['bonus_double'] = {
  fr: 'Double la mise (bonus)',
  en: 'Double up (bonus)',
  es: 'Duplica (bonus)',
  de: 'Verdopple (Bonus)',
  it: 'Raddoppia (bonus)',
  pt: 'Dobre (bônus)',
}
challengeTexts['bonus_exchange'] = {
  fr: 'Échange un gage (bonus)',
  en: 'Exchange a dare (bonus)',
  es: 'Intercambia un reto (bonus)',
  de: 'Tausche eine Aufgabe (Bonus)',
  it: 'Scambia una sfida (bonus)',
  pt: 'Troca um desafio (bônus)',
}

// premium placeholders (small set for demo)
add('premium', 20, (lang, n) => ({
  fr: `Premium défi #${n}`,
  en: `Premium challenge #${n}`,
  es: `Desafío premium #${n}`,
  de: `Premium Herausforderung #${n}`,
  it: `Sfida premium #${n}`,
  pt: `Desafio premium #${n}`,
}[lang] as string))

export const friendsIds = Array.from({length:10}, (_,i)=>`friends_${i+1}`)
export const familyIds = Array.from({length:10}, (_,i)=>`family_${i+1}`)
export const coupleIds = Array.from({length:10}, (_,i)=>`couple_${i+1}`)
export const bonusIds = ['bonus_double','bonus_exchange']
export const premiumIds = Array.from({length:20}, (_,i)=>`premium_${i+1}`)

export default challengeTexts
