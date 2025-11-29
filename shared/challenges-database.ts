// Clean minimal challenges database to restore compilation.
export type ChallengeCategory = 'drink' | 'action' | 'social' | 'game' | 'performance';
export type GameMode = 'friends' | 'family' | 'couple' | 'custom';

export interface Challenge {
  id: string;
  texts: { fr: string; en: string; es?: string; de?: string; it?: string; pt?: string };
  category: ChallengeCategory;
  mode: GameMode | string;
  difficulty: number;
}

export const challengeDatabase: Challenge[] = [
  {
    id: 'friends_1',
    texts: { fr: 'Dis quelque chose de sympa.', en: 'Say something nice.' },
    category: 'social',
    mode: 'friends',
    difficulty: 1,
  },
  {
    id: 'friends_2',
    texts: { fr: "Fais un compliment sincère à la personne à ta droite.", en: 'Give a sincere compliment to the person on your right.' },
    category: 'social',
    mode: 'friends',
    difficulty: 1,
  },
  {
    id: 'couple_1',
    texts: { fr: "Partage la chose la plus romantique que tu aies faite.", en: "Share the most romantic thing you've ever done." },
    category: 'social',
    mode: 'couple',
    difficulty: 1,
  },
  {
    id: 'couple_2',
    texts: { fr: "Donne un compliment sincère à ton/ta partenaire en un mot.", en: 'Give your partner a sincere compliment in one word.' },
    category: 'social',
    mode: 'couple',
    difficulty: 1,
  },
  {
    id: 'family_1',
    texts: { fr: "Raconte une tradition familiale que tu aimes.", en: 'Tell a family tradition you like.' },
    category: 'social',
    mode: 'family',
    difficulty: 1,
  },
  {
    id: 'family_2',
    texts: { fr: 'Chantez un petit refrain ensemble.', en: 'Sing a short chorus together.' },
    category: 'performance',
    mode: 'family',
    difficulty: 1,
  },
];

export function getChallengeById(id: string): Challenge | undefined {
  return challengeDatabase.find((challenge) => challenge.id === id);
}

export function getChallengesByMode(mode: Challenge['mode']): Challenge[] {
  return challengeDatabase.filter((challenge) => challenge.mode === mode);
}

export function getChallengeText(challengeId: string, language: keyof Challenge['texts'] = 'fr'): string {
  const challenge = getChallengeById(challengeId);
  if (!challenge) return challengeId;
  return challenge.texts[language] || challenge.texts.fr;
}
// Minimal clean database to restore compilation
export type ChallengeCategory = 'drink' | 'action' | 'social' | 'game' | 'performance';
export type GameMode = 'friends' | 'family' | 'couple' | 'custom';

export interface Challenge {
  id: string;
  // Clean minimal challenges database to restore compilation.
  export type ChallengeCategory = 'drink' | 'action' | 'social' | 'game' | 'performance';
  export type GameMode = 'friends' | 'family' | 'couple' | 'custom';

  export interface Challenge {
    id: string;
    texts: { fr: string; en: string; es?: string; de?: string; it?: string; pt?: string };
    category: ChallengeCategory;
    mode: GameMode | string;
    difficulty: number;
  }

  export const challengeDatabase: Challenge[] = [
    {
      id: 'friends_1',
      texts: { fr: 'Dis quelque chose de sympa.', en: 'Say something nice.' },
      category: 'social',
      mode: 'friends',
      difficulty: 1,
    },
    {
      id: 'friends_2',
      texts: { fr: "Fais un compliment sincère à la personne à ta droite.", en: 'Give a sincere compliment to the person on your right.' },
      category: 'social',
      mode: 'friends',
      difficulty: 1,
    },
    {
      id: 'couple_1',
      texts: { fr: "Partage la chose la plus romantique que tu aies faite.", en: "Share the most romantic thing you've ever done." },
      category: 'social',
      mode: 'couple',
      difficulty: 1,
    },
    {
      id: 'couple_2',
      texts: { fr: "Donne un compliment sincère à ton/ta partenaire en un mot.", en: 'Give your partner a sincere compliment in one word.' },
      category: 'social',
      mode: 'couple',
      difficulty: 1,
    },
    {
      id: 'family_1',
      texts: { fr: "Raconte une tradition familiale que tu aimes.", en: 'Tell a family tradition you like.' },
      category: 'social',
      mode: 'family',
      difficulty: 1,
    },
    {
      id: 'family_2',
      texts: { fr: 'Chantez un petit refrain ensemble.', en: 'Sing a short chorus together.' },
      category: 'performance',
      mode: 'family',
      difficulty: 1,
    },
  ];

  export function getChallengeById(id: string): Challenge | undefined {
    return challengeDatabase.find((challenge) => challenge.id === id);
  }

  export function getChallengesByMode(mode: Challenge['mode']): Challenge[] {
    return challengeDatabase.filter((challenge) => challenge.mode === mode);
  }

  export function getChallengeText(challengeId: string, language: keyof Challenge['texts'] = 'fr'): string {
    const challenge = getChallengeById(challengeId);
    if (!challenge) return challengeId;
    return challenge.texts[language] || challenge.texts.fr;
  }
      de: "Tauscht eine kleine Überraschung (eine Geste) für diese Woche aus.",
      it: "Scambiate una piccola sorpresa (un gesto) da fare questa settimana.",
      pt: "Troquem uma pequena surpresa (um gesto) para fazer esta semana."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_18',
    texts: {
      fr: "Composez ensemble une courte chanson romantique.",
      en: "Compose a short romantic song together.",
      es: "Compongan juntos una corta canción romántica.",
      de: "Komponiert zusammen ein kurzes romantisches Lied.",
      it: "Componete insieme una breve canzone romantica.",
      pt: "Compõem juntos uma curta canção romântica."
    },
    category: 'performance',
    mode: 'couple',
    difficulty: 2
  },
  {
    id: 'couple_19',
    texts: {
      fr: "Posez-vous mutuellement une question inconnue et répondez honnêtement.",
      en: "Ask each other an unknown question and answer honestly.",
      es: "Hazse una pregunta desconocida y respondan con honestidad.",
      de: "Stellt euch gegenseitig eine unbekannte Frage und beantwortet sie ehrlich.",
      it: "Fatevi una domanda sconosciuta e rispondete onestamente.",
      pt: "Façam uma pergunta desconhecida um ao outro e respondam honestamente."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 2
  },
  {
    id: 'couple_20',
    texts: {
      fr: "Terminez la phrase : 'Ce que j'aime le plus chez toi...'",
      en: "Finish the sentence: 'What I love most about you is...'",
      es: "Termina la frase: 'Lo que más amo de ti es...'",
      de: "Beende den Satz: 'Was ich am meisten an dir liebe ist...'",
      it: "Completa la frase: 'Ciò che amo di più di te è...'",
      pt: "Complete a frase: 'O que mais amo em você é...'"
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  }
];

// Helper functions
export function getChallengeById(id: string): Challenge | undefined {
  return challengeDatabase.find(challenge => challenge.id === id);
}

export function getChallengesByMode(mode: Challenge['mode']): Challenge[] {
  return challengeDatabase.filter(challenge => challenge.mode === mode);
}

export function getChallengeText(challengeId: string, language: keyof Challenge['texts'] = 'fr'): string {
  const challenge = getChallengeById(challengeId);
  if (!challenge) return challengeId;
  return challenge.texts[language] || challenge.texts.fr;
}
// Types pour notre base de données de défis
export type ChallengeCategory = 'drink' | 'action' | 'social' | 'game' | 'performance';

export interface Challenge {
  id: string;
  texts: {
    fr: string;
    en: string;
    es: string;
    de: string;
    // Family mode removed per request
      fr: "Mime le titre d'une chanson : premier qui devine donne 2 gorgées.",
      en: "Mime a song title: first to guess gives out 2 sips.",
      es: "Mima el título de una canción: el primero en adivinar da 2 tragos.",
      de: "Mime einen Songtitel: Wer zuerst rät, verteilt 2 Schlücke.",
      it: "Mima il titolo di una canzone: il primo che indovina distribuisce 2 sorsi.",
      pt: "Mime o título de uma música: quem adivinhar primeiro dá 2 goles."
    },
    category: 'game',
    mode: 'friends',
    difficulty: 1
  },
  {
    id: 'friends_11',
    texts: {
      fr: "Raconte ton meilleur souvenir avec la personne en face de toi.",
      en: "Tell your best memory with the person opposite you.",
      es: "Cuenta tu mejor recuerdo con la persona enfrente de ti.",
      de: "Erzähle deine schönste Erinnerung mit der Person gegenüber.",
      it: "Racconta il tuo ricordo migliore con la persona di fronte a te.",
      pt: "Conte sua melhor lembrança com a pessoa à sua frente."
    },
    category: 'social',
    mode: 'friends',
    difficulty: 1
  },
  {
    id: 'friends_12',
    texts: {
      fr: "Défi rapidité : cite 5 marques de bière en 7s, sinon bois.",
      en: "Speed challenge: name 5 beer brands in 7s, or drink.",
      es: "Reto de velocidad: nombra 5 marcas de cerveza en 7s, o bebe.",
      de: "Geschwindigkeits-Challenge: Nenne 5 Biermarken in 7s, sonst trink.",
      it: "Sfida di velocità: nomina 5 marche di birra in 7s, altrimenti bevi.",
      pt: "Desafio de velocidade: nomeie 5 marcas de cerveja em 7s, ou beba."
    },
    category: 'game',
    mode: 'friends',
    difficulty: 2
  },
  {
    id: 'friends_13',
    texts: {
      fr: "Fais une danse ridicule pendant 20 secondes.",
      en: "Do a ridiculous dance for 20 seconds.",
      es: "Haz un baile ridículo durante 20 segundos.",
      de: "Mache 20 Sekunden lang einen lächerlichen Tanz.",
      it: "Fai una danza ridicola per 20 secondi.",
      pt: "Faça uma dança ridícula por 20 segundos."
    },
    category: 'performance',
    mode: 'friends',
    difficulty: 1
  },
  {
    id: 'friends_14',
    texts: {
      fr: "Déclare une vérité embarrassante, sinon bois.",
      en: "Reveal an embarrassing truth, or drink.",
      es: "Revela una verdad vergonzosa, o bebe.",
      de: "Enthülle eine peinliche Wahrheit, oder trink.",
      it: "Rivela una verità imbarazzante, altrimenti bevi.",
      pt: "Revele uma verdade embaraçosa, ou beba."
    },
    category: 'social',
    mode: 'friends',
    difficulty: 2
  },
  {
    id: 'friends_15',
    texts: {
      fr: "Choisis un joueur : il boit si perd au prochain défi.",
      en: "Pick a player: they drink if they lose the next challenge.",
      es: "Elige a un jugador: bebe si pierde el próximo desafío.",
      de: "Wähle einen Spieler: Er trinkt, wenn er die nächste Aufgabe verliert.",
      it: "Scegli un giocatore: beve se perde la prossima sfida.",
      pt: "Escolha um jogador: ele bebe se perder o próximo desafio."
    },
    category: 'game',
    mode: 'friends',
    difficulty: 1
  },
  {
    id: 'friends_16',
    texts: {
      fr: "Imite un animal célèbre, les autres votent pour la meilleure imitation.",
      en: "Imitate a famous animal, others vote for best imitation.",
      es: "Imita un animal famoso, los demás votan la mejor imitación.",
      de: "Imitiere ein berühmtes Tier, die anderen wählen die beste Imitation.",
      it: "Imita un animale famoso, gli altri votano la migliore imitazione.",
      pt: "Imite um animal famoso, os outros votam na melhor imitação."
    },
    category: 'performance',
    mode: 'friends',
    difficulty: 1
  },
  {
    id: 'friends_17',
    texts: {
      fr: "Fais deviner une célébrité en mimant ; 3 essais.",
      en: "Make a celebrity guessed by miming; 3 tries.",
      es: "Haz adivinar una celebridad mediante mímica; 3 intentos.",
      de: "Lass eine Berühmtheit durch Pantomime erraten; 3 Versuche.",
      it: "Fai indovinare una celebrità mimando; 3 tentativi.",
      pt: "Faça uma celebridade ser adivinhada por mímica; 3 tentativas."
    },
    category: 'game',
    mode: 'friends',
    difficulty: 1
  },
  {
    id: 'friends_18',
    texts: {
      fr: "Donne 3 faits surprenants sur toi-même.",
      en: "Give 3 surprising facts about yourself.",
      es: "Da 3 hechos sorprendentes sobre ti.",
      de: "Nenne 3 überraschende Fakten über dich.",
      it: "Dai 3 fatti sorprendenti su di te.",
      pt: "Dê 3 fatos surpreendentes sobre você."
    },
    category: 'social',
    mode: 'friends',
    difficulty: 1
  },
  {
    id: 'friends_19',
    texts: {
      fr: "Défi chant : improvise un couplet drôle sur le groupe.",
      en: "Sing challenge: improvise a funny verse about the group.",
      es: "Reto de canto: improvisa un verso divertido sobre el grupo.",
      de: "Sing-Challenge: Improvisiere einen lustigen Vers über die Gruppe.",
      it: "Sfida canora: improvvisa un verso divertente sul gruppo.",
      pt: "Desafio de canto: improvise um verso engraçado sobre o grupo."
    },
    category: 'performance',
    mode: 'friends',
    difficulty: 2
  },
  {
    id: 'friends_20',
    texts: {
      fr: "Choisis une personne : elle doit échanger un vêtement avec toi jusqu'à la fin du tour.",
      en: "Pick someone: they must swap one clothing item with you until the end of the round.",
      es: "Elige a alguien: debe intercambiar una prenda contigo hasta el final de la ronda.",
      de: "Wähle jemanden: Er muss ein Kleidungsstück mit dir tauschen bis zum Ende der Runde.",
      it: "Scegli qualcuno: deve scambiare un capo con te fino alla fine del turno.",
      pt: "Escolha alguém: eles devem trocar uma peça de roupa com você até o fim da rodada."
    },
    category: 'social',
    mode: 'friends',
    difficulty: 2
  },

  // === FAMILY (famille) - 20 défis bon enfant ===
  {
    id: 'family_1',
    texts: {
      fr: "Raconte la meilleure blague familiale que tu connais.",
      en: "Tell the best family-friendly joke you know.",
      es: "Cuenta el mejor chiste familiar que conozcas.",
      de: "Erzähle den besten familienfreundlichen Witz, den du kennst.",
      it: "Racconta la migliore barzelletta familiare che conosci.",
      pt: "Conte a melhor piada familiar que você conhece."
    },
    category: 'performance',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_2',
    texts: {
      fr: "Fais une imitation gentille d'un membre de la famille (sans offenser).",
      en: "Do a kind imitation of a family member (no offense).",
      es: "Haz una imitación amable de un familiar (sin ofender).",
      de: "Mache eine liebevolle Imitation eines Familienmitglieds (nicht beleidigend).",
      it: "Fai un'imitazione gentile di un familiare (senza offendere).",
      pt: "Faça uma imitação carinhosa de um membro da família (sem ofender)."
    },
    category: 'performance',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_3',
    texts: {
      fr: "Montre aux autres ton talent caché le plus inoffensif.",
      en: "Show the others your most harmless hidden talent.",
      es: "Muestra a los demás tu talento oculto más inofensivo.",
      de: "Zeige den anderen dein harmlosestes verborgenes Talent.",
      it: "Mostra agli altri il tuo talento nascosto più innocuo.",
      pt: "Mostre aos outros seu talento oculto mais inofensivo."
    },
    category: 'performance',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_4',
    texts: {
      fr: "Fais deviner un personnage de dessin animé en 3 gestes.",
      en: "Guess a cartoon character in 3 gestures.",
      es: "Haz adivinar un personaje de dibujos en 3 gestos.",
      de: "Lass einen Zeichentrickcharakter in 3 Gesten erraten.",
      it: "Fai indovinare un cartone animato in 3 gesti.",
      pt: "Faça adivinhar um personagem de desenho em 3 gestos."
    },
    category: 'game',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_5',
    texts: {
      fr: "Raconte une anecdote d'enfance drôle mais gentille.",
      en: "Tell a funny but kind childhood anecdote.",
      es: "Cuenta una anécdota de la infancia divertida pero amable.",
      de: "Erzähle eine lustige, aber nette Kindheit Anekdote.",
      it: "Racconta un aneddoto d'infanzia divertente ma carino.",
      pt: "Conte uma anedota de infância engraçada, mas gentil."
    },
    category: 'social',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_6',
    texts: {
      fr: "Chante ensemble un refrain connu, tous les autres boivent une gorgée.",
      en: "Sing a well-known chorus together; everyone else takes a sip.",
      es: "Canten juntos un estribillo conocido; los demás toman un trago.",
      de: "Singt gemeinsam einen bekannten Refrain; alle anderen trinken einen Schluck.",
      it: "Cantate insieme un ritornello famoso; gli altri bevono un sorso.",
      pt: "Cantem juntos um refrão conhecido; os outros tomam um gole."
    },
    category: 'performance',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_7',
    texts: {
      fr: "Montre une photo d'enfance et raconte son histoire.",
      en: "Show a childhood photo and tell its story.",
      es: "Muestra una foto de la infancia y cuenta su historia.",
      de: "Zeige ein Kinderfoto und erzähle seine Geschichte.",
      it: "Mostra una foto d'infanzia e raccontane la storia.",
      pt: "Mostre uma foto de infância e conte sua história."
    },
    category: 'social',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_8',
    texts: {
      fr: "Invente une devinette familiale : si personne ne trouve, tu expliques.",
      en: "Invent a family riddle: if no one finds it, you explain.",
      es: "Inventa un acertijo familiar: si nadie lo resuelve, tú lo explicas.",
      de: "Erfinde ein Familienrätsel: Wenn niemand es löst, erklärst du es.",
      it: "Inventa un indovinello famigliare: se nessuno indovina, lo spieghi tu.",
      pt: "Invente um enigma familiar: se ninguém acertar, você explica."
    },
    category: 'game',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_9',
    texts: {
      fr: "Propose une activité simple pour la prochaine réunion de famille.",
      en: "Propose a simple activity for the next family gathering.",
      es: "Propón una actividad sencilla para la próxima reunión familiar.",
      de: "Schlage eine einfache Aktivität für das nächste Familientreffen vor.",
      it: "Proponi un'attività semplice per il prossimo incontro di famiglia.",
      pt: "Proponha uma atividade simples para a próxima reunião de família."
    },
    category: 'social',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_10',
    texts: {
      fr: "Fais deviner un objet du salon en 10 secondes.",
      en: "Guess an object in the living room in 10 seconds.",
      es: "Adivina un objeto del salón en 10 segundos.",
      de: "Errate einen Gegenstand im Wohnzimmer in 10 Sekunden.",
      it: "Indovina un oggetto del salotto in 10 secondi.",
      pt: "Adivinhe um objeto da sala em 10 segundos."
    },
    category: 'game',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_11',
    texts: {
      fr: "Dis un mot gentil à la personne la plus âgée présente.",
      en: "Say a kind word to the oldest person present.",
      es: "Di una palabra amable a la persona de mayor edad presente.",
      de: "Sage ein freundliches Wort zur ältesten anwesenden Person.",
      it: "Di una parola gentile alla persona più anziana presente.",
      pt: "Diga uma palavra gentil para a pessoa mais velha presente."
    },
    category: 'social',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_12',
    texts: {
      fr: "Raconte une tradition familiale que tu apprécies.",
      en: "Tell a family tradition you appreciate.",
      es: "Cuenta una tradición familiar que aprecias.",
      de: "Erzähle von einer Familientradition, die du schätzt.",
      it: "Racconta una tradizione di famiglia che apprezzi.",
      pt: "Conte uma tradição familiar que você aprecia."
    },
    category: 'social',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_13',
    texts: {
      fr: "Dessine un objet simple les yeux fermés : les autres devinent.",
      en: "Draw a simple object with closed eyes: others guess.",
      es: "Dibuja un objeto simple con los ojos cerrados: los demás adivinan.",
      de: "Zeichne mit geschlossenen Augen ein einfaches Objekt: die anderen raten.",
      it: "Disegna un oggetto semplice a occhi chiusi: gli altri indovinano.",
      pt: "Desenhe um objeto simples de olhos fechados: os outros adivinham."
    },
    category: 'game',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_14',
    texts: {
      fr: "Partage une recette familiale préférée en 30s.",
      en: "Share a favorite family recipe in 30s.",
      es: "Comparte una receta familiar favorita en 30s.",
      de: "Teile ein Lieblingsfamilienrezept in 30s.",
      it: "Condividi una ricetta di famiglia preferita in 30s.",
      pt: "Compartilhe uma receita familiar favorita em 30s."
    },
    category: 'social',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_15',
    texts: {
      fr: "Organise un mini-quizz familial (3 questions).",
      en: "Organize a mini family quiz (3 questions).",
      es: "Organiza un mini quiz familiar (3 preguntas).",
      de: "Organisiere ein Mini-Familienquiz (3 Fragen).",
      it: "Organizza un mini quiz familiare (3 domande).",
      pt: "Organize um mini quiz familiar (3 perguntas)."
    },
    category: 'game',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_16',
    texts: {
      fr: "Chantez tous ensemble un refrain d'enfance.",
      en: "Sing together a childhood chorus.",
      es: "Canten juntos un estribillo de la infancia.",
      de: "Singt zusammen einen Refrain aus der Kindheit.",
      it: "Cantate insieme un ritornello dell'infanzia.",
      pt: "Cantem juntos um refrão da infância."
    },
    category: 'performance',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_17',
    texts: {
      fr: "Fais un compliment sincère à un enfant présent (ou imaginaire).",
      en: "Give a sincere compliment to a child present (or imaginary).",
      es: "Haz un cumplido sincero a un niño presente (o imaginario).",
      de: "Mache einem anwesenden (oder imaginären) Kind ein aufrichtiges Kompliment.",
      it: "Fai un complimento sincero a un bambino presente (o immaginario).",
      pt: "Faça um elogio sincero a uma criança presente (ou imaginária)."
    },
    category: 'social',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_18',
    texts: {
      fr: "Propose une activité tranquille à faire après le repas.",
      en: "Propose a calm activity to do after the meal.",
      es: "Propón una actividad tranquila para después de la comida.",
      de: "Schlage eine ruhige Aktivität für nach dem Essen vor.",
      it: "Proponi un'attività tranquilla da fare dopo il pasto.",
      pt: "Proponha uma atividade calma para fazer após a refeição."
    },
    category: 'social',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_19',
    texts: {
      fr: "Mime une activité familiale traditionnelle, les autres devinent.",
      en: "Mime a traditional family activity, others guess.",
      es: "Mima una actividad familiar tradicional, los demás adivinan.",
      de: "Mime eine traditionelle Familienaktivität, die anderen raten.",
      it: "Mima un'attività familiare tradizionale, gli altri indovinano.",
      pt: "Mime uma atividade familiar tradicional, os outros adivinham."
    },
    category: 'game',
    mode: 'family',
    difficulty: 1
  },
  {
    id: 'family_20',
    texts: {
      fr: "Propose un toast pour la famille et dis pourquoi elle est importante.",
      en: "Propose a family toast and say why they matter.",
      es: "Propón un brindis por la familia y di por qué es importante.",
      de: "Schlage einen Familientoast vor und sag, warum sie wichtig ist.",
      it: "Proponi un brindisi per la famiglia e spiega perché è importante.",
      pt: "Proponha um brinde à família e diga por que ela é importante."
    },
    category: 'social',
    mode: 'family',
    difficulty: 1
  },

  // === COUPLE - 20 défis romantiques / à faire autour d'un verre ===
  {
    id: 'couple_1',
    texts: {
      fr: "Partage la chose la plus romantique que tu aies faite.",
      en: "Share the most romantic thing you've ever done.",
      es: "Comparte lo más romántico que hayas hecho.",
      de: "Teile die romantischste Sache, die du je getan hast.",
      it: "Condividi la cosa più romantica che hai fatto.",
      pt: "Compartilhe a coisa mais romântica que você já fez."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_2',
    texts: {
      fr: "Donne un compliment sincère à ton/ta partenaire en un mot.",
      en: "Give your partner a sincere compliment in one word.",
      es: "Dale a tu pareja un cumplido sincero en una palabra.",
      de: "Gib deinem Partner ein aufrichtiges Kompliment in einem Wort.",
      it: "Dai al tuo partner un complimento sincero in una parola.",
      pt: "Dê ao seu parceiro um elogio sincero em uma palavra."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_3',
    texts: {
      fr: "Raconte votre meilleur souvenir ensemble en 30s.",
      en: "Tell your best memory together in 30s.",
      es: "Cuenta tu mejor recuerdo juntos en 30s.",
      de: "Erzählt euer schönstes gemeinsames Erlebnis in 30s.",
      it: "Racconta il vostro miglior ricordo insieme in 30s.",
      pt: "Conte sua melhor lembrança juntos em 30s."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_4',
    texts: {
      fr: "Un bisou sur la joue ou une gorgée : choisis.",
      en: "A kiss on the cheek or a sip: choose.",
      es: "Un beso en la mejilla o un trago: elige.",
      de: "Ein Kuss auf die Wange oder ein Schluck: Entscheide.",
      it: "Un bacio sulla guancia o un sorso: scegli.",
      pt: "Um beijo na bochecha ou um gole: escolha."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_5',
    texts: {
      fr: "Raconte la première impression que tu as eue de ton/ta partenaire.",
      en: "Share your first impression of your partner.",
      es: "Comparte tu primera impresión de tu pareja.",
      de: "Teile deinen ersten Eindruck von deinem Partner.",
      it: "Condividi la tua prima impressione del tuo partner.",
      pt: "Compartilhe sua primeira impressão do seu parceiro."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_6',
    texts: {
      fr: "Dites chacun une qualité que vous admirez chez l'autre.",
      en: "Each say one quality you admire in the other.",
      es: "Cada uno diga una cualidad que admira del otro.",
      de: "Nennt jeweils eine Eigenschaft, die ihr am anderen bewundert.",
      it: "Dite ciascuno una qualità che ammirate dell'altro.",
      pt: "Cada um diga uma qualidade que admira no outro."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_7',
    texts: {
      fr: "Échangez un souvenir drôle lié à votre relation.",
      en: "Exchange a funny memory related to your relationship.",
      es: "Compartan un recuerdo divertido relacionado con su relación.",
      de: "Teilt eine lustige Erinnerung zu eurer Beziehung.",
      it: "Scambiate un ricordo divertente legato alla vostra relazione.",
      pt: "Troquem uma lembrança engraçada relacionada ao relacionamento."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_8',
    texts: {
      fr: "Faites un mini jeu de questions : 3 questions rapides.",
      en: "Play a mini Q&A: 3 quick questions.",
      es: "Jueguen un mini Q&A: 3 preguntas rápidas.",
      de: "Spielt ein Mini-Q&A: 3 schnelle Fragen.",
      it: "Giocate a un mini Q&A: 3 domande veloci.",
      pt: "Joguem um mini Q&A: 3 perguntas rápidas."
    },
    category: 'game',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_9',
    texts: {
      fr: "Fermez les yeux et décrivez la meilleure qualité de l'autre.",
      en: "Close your eyes and describe the other's best quality.",
      es: "Cierra los ojos y describe la mejor cualidad del otro.",
      de: "Schließt die Augen und beschreibt die beste Eigenschaft des anderen.",
      it: "Chiudete gli occhi e descrivete la migliore qualità dell'altro.",
      pt: "Fechem os olhos e descrevam a melhor qualidade do outro."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_10',
    texts: {
      fr: "Faites un mini-danse collés pendant 20 secondes.",
      en: "Do a mini dance close together for 20 seconds.",
      es: "Hagan un mini baile juntos por 20 segundos.",
      de: "Macht 20 Sekunden lang einen kleinen Tanz eng beieinander.",
      it: "Fate una mini danza abbracciati per 20 secondi.",
      pt: "Façam uma mini dança juntinhos por 20 segundos."
    },
    category: 'performance',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_11',
    texts: {
      fr: "Écrivez chacun un mot doux et lisez-le à voix haute.",
      en: "Each write a sweet word and read it aloud.",
      es: "Cada uno escribe una palabra dulce y la lee en voz alta.",
      de: "Schreibt jeweils ein liebes Wort und lest es laut vor.",
      it: "Scrivete ciascuno una parola dolce e leggetela ad alta voce.",
      pt: "Cada um escreva uma palavra doce e leia em voz alta."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_12',
    texts: {
      fr: "Racontez la première impression lors de votre premier rendez-vous.",
      en: "Share your first impression from your first date.",
      es: "Comparte tu primera impresión de la primera cita.",
      de: "Teilt euren ersten Eindruck vom ersten Date.",
      it: "Condividi la prima impressione del vostro primo appuntamento.",
      pt: "Compartilhe sua primeira impressão do primeiro encontro."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_13',
    texts: {
      fr: "Donnez-vous mutuellement un mini massage d'1 minute.",
      en: "Give each other a mini 1-minute massage.",
      es: "Dense un mini masaje de 1 minuto mutuamente.",
      de: "Gebt euch gegenseitig eine Mini-Massage von 1 Minute.",
      it: "Fatevi un mini massaggio di 1 minuto a vicenda.",
      pt: "Dêem-se mutuamente uma mini massagem de 1 minuto."
    },
    category: 'action',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_14',
    texts: {
      fr: "Partagez le plat préféré que vous aimeriez cuisiner ensemble.",
      en: "Share the favorite dish you'd like to cook together.",
      es: "Comparte el plato favorito que te gustaría cocinar juntos.",
      de: "Teilt das Lieblingsgericht, das ihr zusammen kochen möchtet.",
      it: "Condividi il piatto preferito che vorreste cucinare insieme.",
      pt: "Compartilhem o prato favorito que gostariam de cozinhar juntos."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_15',
    texts: {
      fr: "Chuchote une chose que tu aimes chez l'autre.",
      en: "Whisper one thing you love about the other.",
      es: "Susurra una cosa que amas del otro.",
      de: "Flüstere eine Sache, die du am anderen liebst.",
      it: "Sussurra una cosa che ami dell'altro.",
      pt: "Sussurre uma coisa que você ama no outro."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_16',
    texts: {
      fr: "Faites chacun une promesse ludique pour le prochain rendez-vous.",
      en: "Make a playful promise each for the next date.",
      es: "Hagan cada uno una promesa juguetona para la próxima cita.",
      de: "Gebt euch jeweils ein spielerisches Versprechen fürs nächste Date.",
      it: "Fate ciascuno una promessa giocosa per il prossimo appuntamento.",
      pt: "Façam cada um uma promessa divertida para o próximo encontro."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_17',
    texts: {
      fr: "Échangez une petite surprise (un geste) à faire cette semaine.",
      en: "Exchange a small surprise (a gesture) to do this week.",
      es: "Intercambien una pequeña sorpresa (un gesto) para hacer esta semana.",
      de: "Tauscht eine kleine Überraschung (eine Geste) für diese Woche aus.",
      it: "Scambiate una piccola sorpresa (un gesto) da fare questa settimana.",
      pt: "Troquem uma pequena surpresa (um gesto) para fazer esta semana."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  },
  {
    id: 'couple_18',
    texts: {
      fr: "Composez ensemble une courte chanson romantique.",
      en: "Compose a short romantic song together.",
      es: "Compongan juntos una corta canción romántica.",
      de: "Komponiert zusammen ein kurzes romantisches Lied.",
      it: "Componete insieme una breve canzone romantica.",
      pt: "Compõem juntos uma curta canção romântica."
    },
    category: 'performance',
    mode: 'couple',
    difficulty: 2
  },
  {
    id: 'couple_19',
    texts: {
      fr: "Posez-vous mutuellement une question inconnue et répondez honnêtement.",
      en: "Ask each other an unknown question and answer honestly.",
      es: "Hazse una pregunta desconocida y respondan con honestidad.",
      de: "Stellt euch gegenseitig eine unbekannte Frage und beantwortet sie ehrlich.",
      it: "Fatevi una domanda sconosciuta e rispondete onestamente.",
      pt: "Façam uma pergunta desconhecida um ao outro e respondam honestamente."
    },
    category: 'social',
    mode: 'couple',
    difficulty: 2
  },
  {
    id: 'couple_20',
    texts: {
      fr: "Terminez la phrase : 'Ce que j'aime le plus chez toi...'",
      en: "Finish the sentence: 'What I love most about you is...'",
      es: "Termina la frase: 'Lo que más amo de ti es...'",
      de: "Beende den Satz: 'Was ich am meisten an dir liebe ist...'",
      it: "Completa la frase: 'Ciò che amo di più di te è...'",
  pt: "Complete a frase: 'O que mais amo em você é...'"
    },
    category: 'social',
    mode: 'couple',
    difficulty: 1
  }
];

// Fonction d'aide pour récupérer un défi par ID
export function getChallengeById(id: string): Challenge | undefined {
  return challengeDatabase.find(challenge => challenge.id === id);
}

// Fonction d'aide pour récupérer les défis par mode
export function getChallengesByMode(mode: Challenge['mode']): Challenge[] {
  return challengeDatabase.filter(challenge => challenge.mode === mode);
}

// Fonction d'aide pour obtenir le texte d'un défi dans une langue spécifique
export function getChallengeText(challengeId: string, language: keyof Challenge['texts'] = 'fr'): string {
  const challenge = getChallengeById(challengeId);
  if (!challenge) return challengeId;
  return challenge.texts[language] || challenge.texts.fr;
}