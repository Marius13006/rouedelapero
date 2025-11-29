import { useLocation } from "wouter";
import { Beer, Users, Heart, Lock, Crown, Globe, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { challenges, type PremiumState } from "@shared/schema";
// counts are derived from `challenges` in @shared/schema
import { motion } from "framer-motion";
import XpProgress from "@/components/ui/XpProgress";
import Achievements from "@/components/ui/Achievements";
import { useQuery } from "@tanstack/react-query";
import { useLanguage } from "@/contexts/LanguageContext";
import { languageNames, type Language } from "@/lib/i18n";

export default function HomePage() {
  const [, setLocation] = useLocation();
  const { language, setLanguage, t } = useLanguage();
  
  const { data: premiumState } = useQuery<PremiumState>({
    queryKey: ['/api/premium'],
  });

  // Use `challenges` from shared schema for reliable counts (avoids relying on an external DB file)
  const modeCounts = (() => {
    const friends = challenges.friends.length;
    const couple = challenges.couple.length;
    const customCount = challenges.custom.length;
    const custom = customCount > 200 ? '200+' : String(customCount);
    return { friends, couple, custom } as Record<string, number | string>;
  })();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.34, 1.56, 0.64, 1],
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-8 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
      <div className="absolute top-3 right-3 z-10">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="default"
              className="bg-white/90 backdrop-blur-sm border-2 border-white/50 hover:bg-white"
              data-testid="select-language"
            >
              <Globe className="w-4 h-4 mr-2" />
              {languageNames[language]}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[180px]">
            {(Object.keys(languageNames) as Language[]).map((lang) => (
              <DropdownMenuItem
                key={lang}
                onClick={() => setLanguage(lang)}
                data-testid={`option-language-${lang}`}
                className="cursor-pointer"
              >
                <Check className={`w-4 h-4 mr-2 ${language === lang ? 'opacity-100' : 'opacity-0'}`} />
                {languageNames[lang]}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
  <div className="w-full max-w-lg mx-auto text-center">
        <motion.div
          className="py-8"
          initial="hidden"
          animate="visible"
          variants={titleVariants}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Beer className="w-16 h-16 text-white" />
            <h1 className="text-8xl md:text-[7.5rem] font-extrabold text-white drop-shadow-lg leading-tight">
              {t.home.title}
            </h1>
            <Beer className="w-16 h-16 text-white" />
          </div>
          <p className="text-xl md:text-2xl text-white/90 font-medium">
            {t.home.subtitle}
          </p>
          <div className="mt-4">
            <XpProgress />
            <Achievements />
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-1 gap-6 pb-8"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <div className="p-1">
              <Button
                onClick={() => setLocation('/wheel/friends')}
                data-testid="button-mode-friends"
                size="lg"
                className="w-full h-40 bg-white text-orange-600 rounded-2xl shadow-lg flex flex-col items-center justify-center gap-2 hover:scale-102 transition-transform duration-150 active:scale-98"
              >
                <Beer className="w-6 h-6 text-orange-600" />
                <span className="text-2xl font-semibold text-orange-600">{t.home.modes.friends}</span>
                <span className="text-sm text-orange-500" data-testid="text-count-friends">
                  {modeCounts.friends} {t.wheel.progress}
                </span>
              </Button>
            </div>
          </motion.div>

          {/* Family mode intentionally hidden on Home page */}

          <motion.div variants={itemVariants}>
            <div className="p-1">
              <Button
                onClick={() => setLocation('/wheel/couple')}
                data-testid="button-mode-couple"
                size="lg"
                className="w-full h-40 bg-white text-orange-600 rounded-2xl shadow-lg flex flex-col items-center justify-center gap-2 hover:scale-102 transition-transform duration-150 active:scale-98"
              >
                <Heart className="w-6 h-6 text-orange-600" />
                <span className="text-2xl font-semibold text-orange-600">{t.home.modes.couple}</span>
                <span className="text-sm text-orange-500" data-testid="text-count-couple">
                  {modeCounts.couple} {t.wheel.progress}
                </span>
              </Button>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="p-1">
              <Button
                onClick={() => setLocation(premiumState?.isPremium ? '/party-setup' : '/premium')}
                data-testid="button-mode-custom"
                size="lg"
                className="w-full h-40 bg-gradient-to-r from-yellow-400 to-amber-500 text-white rounded-2xl shadow-lg flex flex-col items-center justify-center gap-2 hover:scale-102 transition-transform duration-150 active:scale-98"
              >
                {premiumState?.isPremium ? <Crown className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
                <span className="text-2xl font-semibold">{t.home.modes.custom}</span>
                <span className="text-sm text-white/90" data-testid="text-count-custom">
                  {modeCounts.custom} {t.wheel.progress}
                </span>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
