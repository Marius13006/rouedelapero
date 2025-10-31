export type Language = 'fr' | 'en' | 'es' | 'de';

export interface Translations {
  // Common
  common: {
    back: string;
    loading: string;
    error: string;
  };
  // Home Page
  home: {
    title: string;
    subtitle: string;
    modes: {
      friends: string;
      family: string;
      couple: string;
      custom: string;
    };
  };
  // Premium Page
  premium: {
    title: string;
    subtitle: string;
    features: {
      challenges: string;
      bonusWheel: string;
      stats: string;
      history: string;
    };
    unlockButton: string;
  };
  // Party Setup Page
  partySetup: {
    title: string;
    subtitle: string;
    playersSection: string;
    addPlayer: string;
    minPlayers: string;
    maxPlayers: string;
    targetSection: string;
    targetDescription: string;
    customPlaceholder: string;
    unlimited: string;
    challenges: string;
    startButton: string;
    premiumAdvantages: string;
    errors: {
      minPlayers: string;
      duplicateNames: string;
      uniqueNames: string;
    };
  };
  // Wheel Page
  wheel: {
    spinButton: string;
    spinning: string;
    bonusButton: string;
    bonusTitle: string;
    bonusDescription: string;
    statsButton: string;
    progress: string;
    players: string;
    cancel: string;
    launch: string;
  };
  // Result Page
  result: {
    title: string;
    yourChallenge: string;
    yourBonus: string;
    whoDrank: string;
    everyone: string;
    validate: string;
    bonusSpecial: string;
    selectPlayers: string;
    everyoneButton: string;
    confirmButton: string;
    backToWheel: string;
    homeButton: string;
    shareButton: string;
    share: string;
    spinAgain: string;
    errors: {
      noSelection: string;
      selectAtLeast: string;
    };
    success: {
      drinksAdded: string;
      player: string;
      players: string;
      drank: string;
    };
  };
  // Stats Page
  stats: {
    title: string;
    noParty: string;
    totalDrinks: string;
    totalChallenges: string;
    champion: string;
    playerStats: string;
    drinks: string;
    challengesCompleted: string;
    backToWheel: string;
    bonusUsed: string;
  };
}

export const translations: Record<Language, Translations> = {
  fr: {
    common: {
      back: 'Retour',
      loading: 'Chargement...',
      error: 'Erreur',
    },
    home: {
      title: 'La Roue de l\'Apéro',
      subtitle: 'Choisis ton mode de jeu !',
      modes: {
        friends: 'Amis',
        family: 'Famille',
        couple: 'Couple',
        custom: 'Personnalisé',
      },
    },
    premium: {
      title: 'Mode Premium',
      subtitle: 'Débloquez des défis exclusifs et des fonctionnalités avancées !',
      features: {
        challenges: '200+ défis exclusifs',
        bonusWheel: 'Roue bonus spéciale',
        stats: 'Statistiques détaillées',
        history: 'Historique des défis',
      },
      unlockButton: 'Débloquer Premium',
    },
    partySetup: {
      title: 'Créer une Partie Premium',
      subtitle: 'Ajoutez les joueurs et préparez-vous pour l\'apéro !',
      playersSection: 'Joueurs',
      addPlayer: 'Ajouter un joueur',
      minPlayers: 'Il faut au moins 2 joueurs',
      maxPlayers: 'Maximum 10 joueurs par partie',
      targetSection: 'Nombre de défis',
      targetDescription: 'Choisis combien de défis vous voulez faire (optionnel)',
      customPlaceholder: 'Nombre personnalisé',
      unlimited: 'Illimité',
      challenges: 'défis',
      startButton: 'Commencer la Partie',
      premiumAdvantages: 'Avantages Premium',
      errors: {
        minPlayers: 'Il faut au moins 2 joueurs pour commencer',
        duplicateNames: 'Chaque joueur doit avoir un nom unique',
        uniqueNames: 'Chaque joueur doit avoir un nom unique',
      },
    },
    wheel: {
      spinButton: 'Tourner la roue',
      spinning: 'La roue tourne...',
      bonusButton: 'Roue Bonus (1x)',
      bonusTitle: 'Roue Bonus Premium',
      bonusDescription: 'Utilise ta roue bonus unique pour obtenir un effet spécial : Double gage ou Échange de défi !',
      statsButton: 'Statistiques',
      progress: 'défis',
      players: 'joueurs',
      cancel: 'Annuler',
      launch: 'Lancer !',
    },
    result: {
      title: 'Défi',
      yourChallenge: 'Ton défi :',
      yourBonus: 'Ton bonus :',
      whoDrank: 'Qui a bu ?',
      everyone: 'Tout le monde',
      validate: 'Valider',
      bonusSpecial: 'BONUS SPÉCIAL',
      selectPlayers: 'Qui a bu ?',
      everyoneButton: 'Tout le monde',
      confirmButton: 'Valider',
      backToWheel: 'Retour à la roue',
      homeButton: 'Accueil',
      shareButton: 'Partager',
      share: 'Copié !',
      spinAgain: 'Relancer',
      errors: {
        noSelection: 'Sélection vide',
        selectAtLeast: 'Sélectionne au moins un joueur',
      },
      success: {
        drinksAdded: 'Gorgées ajoutées !',
        player: 'joueur a',
        players: 'joueurs ont',
        drank: 'bu !',
      },
    },
    stats: {
      title: 'Statistiques de la Partie',
      noParty: 'Aucune partie en cours',
      totalDrinks: 'Gorgées totales',
      totalChallenges: 'Défis complétés',
      champion: 'Champion',
      playerStats: 'Statistiques par joueur',
      drinks: 'gorgées',
      challengesCompleted: 'défis complétés',
      backToWheel: 'Retour à la roue',
      bonusUsed: '⚡ Roue Bonus utilisée pendant cette partie',
    },
  },
  en: {
    common: {
      back: 'Back',
      loading: 'Loading...',
      error: 'Error',
    },
    home: {
      title: 'The Party Wheel',
      subtitle: 'Choose your game mode!',
      modes: {
        friends: 'Friends',
        family: 'Family',
        couple: 'Couple',
        custom: 'Custom',
      },
    },
    premium: {
      title: 'Premium Mode',
      subtitle: 'Unlock exclusive challenges and advanced features!',
      features: {
        challenges: '200+ exclusive challenges',
        bonusWheel: 'Special bonus wheel',
        stats: 'Detailed statistics',
        history: 'Challenge history',
      },
      unlockButton: 'Unlock Premium',
    },
    partySetup: {
      title: 'Create Premium Party',
      subtitle: 'Add players and get ready to party!',
      playersSection: 'Players',
      addPlayer: 'Add player',
      minPlayers: 'At least 2 players required',
      maxPlayers: 'Maximum 10 players per party',
      targetSection: 'Number of challenges',
      targetDescription: 'Choose how many challenges you want (optional)',
      customPlaceholder: 'Custom number',
      unlimited: 'Unlimited',
      challenges: 'challenges',
      startButton: 'Start Party',
      premiumAdvantages: 'Premium Advantages',
      errors: {
        minPlayers: 'At least 2 players required to start',
        duplicateNames: 'Each player must have a unique name',
        uniqueNames: 'Each player must have a unique name',
      },
    },
    wheel: {
      spinButton: 'Spin the wheel',
      spinning: 'Spinning...',
      bonusButton: 'Bonus Wheel (1x)',
      bonusTitle: 'Premium Bonus Wheel',
      bonusDescription: 'Use your unique bonus wheel to get a special effect: Double Challenge or Challenge Exchange!',
      statsButton: 'Statistics',
      progress: 'challenges',
      players: 'players',
      cancel: 'Cancel',
      launch: 'Spin!',
    },
    result: {
      title: 'Challenge',
      yourChallenge: 'Your challenge:',
      yourBonus: 'Your bonus:',
      whoDrank: 'Who drank?',
      everyone: 'Everyone',
      validate: 'Validate',
      bonusSpecial: 'SPECIAL BONUS',
      selectPlayers: 'Who drank?',
      everyoneButton: 'Everyone',
      confirmButton: 'Confirm',
      backToWheel: 'Back to wheel',
      homeButton: 'Home',
      shareButton: 'Share',
      share: 'Copied!',
      spinAgain: 'Spin again',
      errors: {
        noSelection: 'No selection',
        selectAtLeast: 'Select at least one player',
      },
      success: {
        drinksAdded: 'Drinks added!',
        player: 'player has',
        players: 'players have',
        drank: 'drunk!',
      },
    },
    stats: {
      title: 'Party Statistics',
      noParty: 'No active party',
      totalDrinks: 'Total drinks',
      totalChallenges: 'Completed challenges',
      champion: 'Champion',
      playerStats: 'Player statistics',
      drinks: 'drinks',
      challengesCompleted: 'completed challenges',
      backToWheel: 'Back to wheel',
      bonusUsed: '⚡ Bonus Wheel used during this party',
    },
  },
  es: {
    common: {
      back: 'Volver',
      loading: 'Cargando...',
      error: 'Error',
    },
    home: {
      title: 'La Ruleta del Aperitivo',
      subtitle: '¡Elige tu modo de juego!',
      modes: {
        friends: 'Amigos',
        family: 'Familia',
        couple: 'Pareja',
        custom: 'Personalizado',
      },
    },
    premium: {
      title: 'Modo Premium',
      subtitle: '¡Desbloquea desafíos exclusivos y funciones avanzadas!',
      features: {
        challenges: 'Más de 200 desafíos exclusivos',
        bonusWheel: 'Ruleta especial de bonificación',
        stats: 'Estadísticas detalladas',
        history: 'Historial de desafíos',
      },
      unlockButton: 'Desbloquear Premium',
    },
    partySetup: {
      title: 'Crear Fiesta Premium',
      subtitle: '¡Añade jugadores y prepárate para la fiesta!',
      playersSection: 'Jugadores',
      addPlayer: 'Añadir jugador',
      minPlayers: 'Se requieren al menos 2 jugadores',
      maxPlayers: 'Máximo 10 jugadores por fiesta',
      targetSection: 'Número de desafíos',
      targetDescription: 'Elige cuántos desafíos quieres (opcional)',
      customPlaceholder: 'Número personalizado',
      unlimited: 'Ilimitado',
      challenges: 'desafíos',
      startButton: 'Empezar Fiesta',
      premiumAdvantages: 'Ventajas Premium',
      errors: {
        minPlayers: 'Se necesitan al menos 2 jugadores para empezar',
        duplicateNames: 'Cada jugador debe tener un nombre único',
        uniqueNames: 'Cada jugador debe tener un nombre único',
      },
    },
    wheel: {
      spinButton: 'Girar la ruleta',
      spinning: 'Girando...',
      bonusButton: 'Ruleta Bonus (1x)',
      bonusTitle: 'Ruleta Bonus Premium',
      bonusDescription: '¡Usa tu ruleta bonus única para obtener un efecto especial: Doble Desafío o Intercambio de Desafío!',
      statsButton: 'Estadísticas',
      progress: 'desafíos',
      players: 'jugadores',
      cancel: 'Cancelar',
      launch: '¡Girar!',
    },
    result: {
      title: 'Desafío',
      yourChallenge: 'Tu desafío:',
      yourBonus: 'Tu bonus:',
      whoDrank: '¿Quién bebió?',
      everyone: 'Todos',
      validate: 'Validar',
      bonusSpecial: 'BONUS ESPECIAL',
      selectPlayers: '¿Quién bebió?',
      everyoneButton: 'Todos',
      confirmButton: 'Confirmar',
      backToWheel: 'Volver a la ruleta',
      homeButton: 'Inicio',
      shareButton: 'Compartir',
      share: '¡Copiado!',
      spinAgain: 'Girar de nuevo',
      errors: {
        noSelection: 'Sin selección',
        selectAtLeast: 'Selecciona al menos un jugador',
      },
      success: {
        drinksAdded: '¡Bebidas añadidas!',
        player: 'jugador ha',
        players: 'jugadores han',
        drank: 'bebido!',
      },
    },
    stats: {
      title: 'Estadísticas de la Fiesta',
      noParty: 'No hay fiesta activa',
      totalDrinks: 'Bebidas totales',
      totalChallenges: 'Desafíos completados',
      champion: 'Campeón',
      playerStats: 'Estadísticas por jugador',
      drinks: 'bebidas',
      challengesCompleted: 'desafíos completados',
      backToWheel: 'Volver a la ruleta',
      bonusUsed: '⚡ Ruleta Bonus utilizada en esta fiesta',
    },
  },
  de: {
    common: {
      back: 'Zurück',
      loading: 'Lädt...',
      error: 'Fehler',
    },
    home: {
      title: 'Das Party-Rad',
      subtitle: 'Wähle deinen Spielmodus!',
      modes: {
        friends: 'Freunde',
        family: 'Familie',
        couple: 'Paar',
        custom: 'Benutzerdefiniert',
      },
    },
    premium: {
      title: 'Premium-Modus',
      subtitle: 'Schalte exklusive Herausforderungen und erweiterte Funktionen frei!',
      features: {
        challenges: 'Über 200 exklusive Herausforderungen',
        bonusWheel: 'Spezielles Bonus-Rad',
        stats: 'Detaillierte Statistiken',
        history: 'Herausforderungsverlauf',
      },
      unlockButton: 'Premium freischalten',
    },
    partySetup: {
      title: 'Premium-Party erstellen',
      subtitle: 'Füge Spieler hinzu und mach dich bereit für die Party!',
      playersSection: 'Spieler',
      addPlayer: 'Spieler hinzufügen',
      minPlayers: 'Mindestens 2 Spieler erforderlich',
      maxPlayers: 'Maximal 10 Spieler pro Party',
      targetSection: 'Anzahl der Herausforderungen',
      targetDescription: 'Wähle, wie viele Herausforderungen ihr machen wollt (optional)',
      customPlaceholder: 'Benutzerdefinierte Anzahl',
      unlimited: 'Unbegrenzt',
      challenges: 'Herausforderungen',
      startButton: 'Party starten',
      premiumAdvantages: 'Premium-Vorteile',
      errors: {
        minPlayers: 'Mindestens 2 Spieler zum Starten erforderlich',
        duplicateNames: 'Jeder Spieler muss einen eindeutigen Namen haben',
        uniqueNames: 'Jeder Spieler muss einen eindeutigen Namen haben',
      },
    },
    wheel: {
      spinButton: 'Rad drehen',
      spinning: 'Dreht...',
      bonusButton: 'Bonus-Rad (1x)',
      bonusTitle: 'Premium-Bonus-Rad',
      bonusDescription: 'Nutze dein einzigartiges Bonus-Rad für einen Spezialeffekt: Doppelte Herausforderung oder Herausforderungstausch!',
      statsButton: 'Statistiken',
      progress: 'Herausforderungen',
      players: 'Spieler',
      cancel: 'Abbrechen',
      launch: 'Drehen!',
    },
    result: {
      title: 'Herausforderung',
      yourChallenge: 'Deine Herausforderung:',
      yourBonus: 'Dein Bonus:',
      whoDrank: 'Wer hat getrunken?',
      everyone: 'Alle',
      validate: 'Bestätigen',
      bonusSpecial: 'SPEZIELLER BONUS',
      selectPlayers: 'Wer hat getrunken?',
      everyoneButton: 'Alle',
      confirmButton: 'Bestätigen',
      backToWheel: 'Zurück zum Rad',
      homeButton: 'Startseite',
      shareButton: 'Teilen',
      share: 'Kopiert!',
      spinAgain: 'Nochmal drehen',
      errors: {
        noSelection: 'Keine Auswahl',
        selectAtLeast: 'Wähle mindestens einen Spieler',
      },
      success: {
        drinksAdded: 'Getränke hinzugefügt!',
        player: 'Spieler hat',
        players: 'Spieler haben',
        drank: 'getrunken!',
      },
    },
    stats: {
      title: 'Party-Statistiken',
      noParty: 'Keine aktive Party',
      totalDrinks: 'Getränke gesamt',
      totalChallenges: 'Abgeschlossene Herausforderungen',
      champion: 'Champion',
      playerStats: 'Spielerstatistiken',
      drinks: 'Getränke',
      challengesCompleted: 'abgeschlossene Herausforderungen',
      backToWheel: 'Zurück zum Rad',
      bonusUsed: '⚡ Bonus-Rad während dieser Party verwendet',
    },
  },
};

export const languageNames: Record<Language, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
  de: 'Deutsch',
};
