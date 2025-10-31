import type { Language } from './i18n';

// Traductions des défis pour chaque langue
type ChallengeTranslations = Record<string, Record<Language, string>>;

export const challengeTexts: ChallengeTranslations = {
  // Bonus challenges
  bonus_double: {
    fr: 'Double gage ! Fais ton défi ET celui du prochain joueur !',
    en: 'Double dare! Do your challenge AND the next player\'s!',
    es: '¡Doble reto! ¡Haz tu desafío Y el del siguiente jugador!',
    de: 'Doppelte Herausforderung! Mach deine UND die des nächsten Spielers!',
  },
  bonus_exchange: {
    fr: 'Échange ton défi avec un joueur de ton choix !',
    en: 'Exchange your challenge with a player of your choice!',
    es: '¡Intercambia tu desafío con un jugador de tu elección!',
    de: 'Tausche deine Herausforderung mit einem Spieler deiner Wahl!',
  },
  
  // Friends mode challenges
  friends_1: {
    fr: "Raconte ta pire anecdote de soirée !",
    en: "Tell your worst party story!",
    es: "¡Cuenta tu peor anécdota de fiesta!",
    de: "Erzähle deine schlimmste Party-Geschichte!",
  },
  friends_2: {
    fr: "Bois une gorgée les yeux fermés",
    en: "Drink a sip with your eyes closed",
    es: "Bebe un sorbo con los ojos cerrados",
    de: "Trinke einen Schluck mit geschlossenen Augen",
  },
  friends_3: {
    fr: "Imite quelqu'un autour de la table",
    en: "Imitate someone around the table",
    es: "Imita a alguien de la mesa",
    de: "Imitiere jemanden am Tisch",
  },
  friends_4: {
    fr: "Fais un compliment à chacun",
    en: "Give everyone a compliment",
    es: "Haz un cumplido a cada uno",
    de: "Mache jedem ein Kompliment",
  },
  friends_5: {
    fr: "Danse pendant 30 secondes",
    en: "Dance for 30 seconds",
    es: "Baila durante 30 segundos",
    de: "Tanze 30 Sekunden lang",
  },
  friends_6: {
    fr: "Chante le refrain de ta chanson préférée",
    en: "Sing the chorus of your favorite song",
    es: "Canta el estribillo de tu canción favorita",
    de: "Singe den Refrain deines Lieblingslieds",
  },
  friends_7: {
    fr: "Distribue 3 gorgées à qui tu veux",
    en: "Give out 3 sips to whoever you want",
    es: "Reparte 3 tragos a quien quieras",
    de: "Verteile 3 Schlucke an wen du willst",
  },
  friends_8: {
    fr: "Bois cul sec !",
    en: "Chug it!",
    es: "¡Bebe de un trago!",
    de: "Trink es auf ex!",
  },
  friends_9: {
    fr: "Raconte un secret rigolo",
    en: "Tell a funny secret",
    es: "Cuenta un secreto gracioso",
    de: "Erzähle ein lustiges Geheimnis",
  },
  friends_10: {
    fr: "Fais le tour de la table en moonwalk",
    en: "Moonwalk around the table",
    es: "Da la vuelta a la mesa haciendo moonwalk",
    de: "Mache einen Moonwalk um den Tisch",
  },
  
  // Family mode challenges
  family_1: {
    fr: "Raconte ton meilleur souvenir d'enfance",
    en: "Tell your best childhood memory",
    es: "Cuenta tu mejor recuerdo de la infancia",
    de: "Erzähle deine schönste Kindheitserinnerung",
  },
  family_2: {
    fr: "Imite un membre de la famille",
    en: "Imitate a family member",
    es: "Imita a un miembro de la familia",
    de: "Imitiere ein Familienmitglied",
  },
  family_3: {
    fr: "Dis ce que tu apprécies chez chacun",
    en: "Say what you appreciate about everyone",
    es: "Di lo que aprecias de cada uno",
    de: "Sage, was du an jedem schätzt",
  },
  family_4: {
    fr: "Chante une chanson de ton enfance",
    en: "Sing a song from your childhood",
    es: "Canta una canción de tu infancia",
    de: "Singe ein Lied aus deiner Kindheit",
  },
  family_5: {
    fr: "Raconte une blague",
    en: "Tell a joke",
    es: "Cuenta un chiste",
    de: "Erzähle einen Witz",
  },
  family_6: {
    fr: "Fais deviner un film en mimant",
    en: "Act out a movie for others to guess",
    es: "Representa una película para que la adivinen",
    de: "Stelle einen Film pantomimisch dar",
  },
  family_7: {
    fr: "Trinque avec tout le monde",
    en: "Toast with everyone",
    es: "Brinda con todos",
    de: "Stoße mit allen an",
  },
  family_8: {
    fr: "Raconte une anecdote drôle sur un proche",
    en: "Tell a funny story about a loved one",
    es: "Cuenta una anécdota graciosa sobre un ser querido",
    de: "Erzähle eine lustige Geschichte über jemanden",
  },
  family_9: {
    fr: "Fais un câlin à quelqu'un",
    en: "Give someone a hug",
    es: "Abraza a alguien",
    de: "Umarme jemanden",
  },
  family_10: {
    fr: "Dis ton plat familial préféré et pourquoi",
    en: "Tell your favorite family dish and why",
    es: "Di tu plato familiar favorito y por qué",
    de: "Nenne dein Lieblingsfamiliengericht und warum",
  },
  
  // Couple mode challenges
  couple_1: {
    fr: "Fais un compliment romantique",
    en: "Give a romantic compliment",
    es: "Haz un cumplido romántico",
    de: "Mache ein romantisches Kompliment",
  },
  couple_2: {
    fr: "Raconte votre premier rendez-vous",
    en: "Tell about your first date",
    es: "Cuenta vuestra primera cita",
    de: "Erzähle von eurem ersten Date",
  },
  couple_3: {
    fr: "Embrasse ton partenaire",
    en: "Kiss your partner",
    es: "Besa a tu pareja",
    de: "Küsse deinen Partner",
  },
  couple_4: {
    fr: "Dis ce que tu aimes le plus chez l'autre",
    en: "Say what you love most about each other",
    es: "Di lo que más te gusta del otro",
    de: "Sage, was du am meisten am anderen magst",
  },
  couple_5: {
    fr: "Trinquez en vous regardant dans les yeux",
    en: "Toast while looking into each other's eyes",
    es: "Brindad mirándoos a los ojos",
    de: "Stoßt an während ihr euch in die Augen schaut",
  },
  couple_6: {
    fr: "Raconte ton moment préféré ensemble",
    en: "Tell about your favorite moment together",
    es: "Cuenta tu momento favorito juntos",
    de: "Erzähle von eurem Lieblingsmoment zusammen",
  },
  couple_7: {
    fr: "Fais une déclaration d'amour",
    en: "Make a declaration of love",
    es: "Haz una declaración de amor",
    de: "Mache eine Liebeserklärung",
  },
  couple_8: {
    fr: "Danse un slow ensemble",
    en: "Dance a slow dance together",
    es: "Bailad un slow juntos",
    de: "Tanzt einen langsamen Tanz zusammen",
  },
  couple_9: {
    fr: "Partagez votre verre",
    en: "Share your drink",
    es: "Compartid vuestra bebida",
    de: "Teilt euer Getränk",
  },
  couple_10: {
    fr: "Racontez comment vous vous êtes rencontrés",
    en: "Tell how you met",
    es: "Contad cómo os conocisteis",
    de: "Erzählt, wie ihr euch kennengelernt habt",
  },
  
  // Custom/Premium mode challenges (205 challenges) - Part 1 (1-50)
  custom_1: {
    fr: "Fais 10 pompes ou bois 2 gorgées",
    en: "Do 10 push-ups or drink 2 sips",
    es: "Haz 10 flexiones o bebe 2 tragos",
    de: "Mache 10 Liegestütze oder trinke 2 Schlucke",
  },
  custom_2: {
    fr: "Appelle quelqu'un et dis-lui que tu l'aimes",
    en: "Call someone and tell them you love them",
    es: "Llama a alguien y dile que le quieres",
    de: "Rufe jemanden an und sage ihm, dass du ihn liebst",
  },
  custom_3: {
    fr: "Raconte ton crush secret d'enfance",
    en: "Tell about your secret childhood crush",
    es: "Cuenta tu crush secreto de la infancia",
    de: "Erzähle von deinem geheimen Kindheitsschwarm",
  },
  custom_4: {
    fr: "Montre la dernière photo de ta galerie",
    en: "Show the last photo in your gallery",
    es: "Muestra la última foto de tu galería",
    de: "Zeige das letzte Foto in deiner Galerie",
  },
  custom_5: {
    fr: "Imite un animal, les autres devinent",
    en: "Imitate an animal, others guess",
    es: "Imita un animal, los demás adivinan",
    de: "Imitiere ein Tier, die anderen raten",
  },
  custom_6: {
    fr: "Bois une gorgée avec le coude de ton voisin",
    en: "Drink a sip with your neighbor's elbow",
    es: "Bebe un sorbo con el codo de tu vecino",
    de: "Trinke einen Schluck mit dem Ellenbogen deines Nachbarn",
  },
  custom_7: {
    fr: "Invente un cocktail avec ce qui est sur la table",
    en: "Invent a cocktail with what's on the table",
    es: "Inventa un cóctel con lo que hay en la mesa",
    de: "Erfinde einen Cocktail mit dem, was auf dem Tisch ist",
  },
  custom_8: {
    fr: "Raconte ta pire note à l'école",
    en: "Tell about your worst grade in school",
    es: "Cuenta tu peor nota en la escuela",
    de: "Erzähle von deiner schlechtesten Note in der Schule",
  },
  custom_9: {
    fr: "Fais un battle de danse avec quelqu'un",
    en: "Have a dance battle with someone",
    es: "Haz una batalla de baile con alguien",
    de: "Mache einen Tanz-Battle mit jemandem",
  },
  custom_10: {
    fr: "Parle avec un accent pendant 3 tours",
    en: "Speak with an accent for 3 rounds",
    es: "Habla con acento durante 3 rondas",
    de: "Sprich 3 Runden lang mit einem Akzent",
  },
  custom_11: {
    fr: "Échange ton verre avec celui d'un autre joueur",
    en: "Exchange your drink with another player",
    es: "Intercambia tu bebida con otro jugador",
    de: "Tausche dein Getränk mit einem anderen Spieler",
  },
  custom_12: {
    fr: "Fais le poirier ou distribue 3 gorgées",
    en: "Do a handstand or give out 3 sips",
    es: "Haz el pino o reparte 3 tragos",
    de: "Mache einen Handstand oder verteile 3 Schlucke",
  },
  custom_13: {
    fr: "Raconte ton rêve le plus bizarre",
    en: "Tell your weirdest dream",
    es: "Cuenta tu sueño más extraño",
    de: "Erzähle deinen seltsamsten Traum",
  },
  custom_14: {
    fr: "Imite une célébrité, les autres devinent",
    en: "Imitate a celebrity, others guess",
    es: "Imita a una celebridad, los demás adivinan",
    de: "Imitiere eine Berühmtheit, die anderen raten",
  },
  custom_15: {
    fr: "Bois en faisant le moonwalk",
    en: "Drink while doing the moonwalk",
    es: "Bebe mientras haces el moonwalk",
    de: "Trinke während du den Moonwalk machst",
  },
};

// Helper function to get translated challenge text
export function getChallengeText(challengeId: string, language: Language): string {
  const challenge = challengeTexts[challengeId];
  if (!challenge) {
    console.warn(`Challenge ID not found: ${challengeId}`);
    return challengeId; // Fallback to ID if translation not found
  }
  return challenge[language] || challenge.fr; // Fallback to French if language not found
}
