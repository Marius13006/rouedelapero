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
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useLanguage } from "@/contexts/LanguageContext";
import { languageNames, type Language } from "@/lib/i18n";

export default function HomePage() {
  const [, setLocation] = useLocation();
  const { language, setLanguage, t } = useLanguage();
  
  const { data: premiumState } = useQuery<PremiumState>({
    queryKey: ['/api/premium'],
  });

  const modeCounts = {
    friends: challenges.friends.length,
    family: challenges.family.length,
    couple: challenges.couple.length,
    custom: "200+",
  };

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
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-12 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
      <div className="absolute top-4 right-4 z-10">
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
      <div className="w-full max-w-md mx-auto text-center">
        <motion.div
          className="py-8"
          initial="hidden"
          animate="visible"
          variants={titleVariants}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Beer className="w-14 h-14 text-white" />
            <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
              {t.home.title}
            </h1>
            <Beer className="w-14 h-14 text-white" />
          </div>
          <p className="text-xl md:text-2xl text-white/90 font-medium">
            {t.home.subtitle}
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col gap-6 pb-12"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <Button
              onClick={() => setLocation("/wheel/friends")}
              data-testid="button-mode-friends"
              size="lg"
              className="w-full h-auto py-6 bg-white text-orange-600 font-bold rounded-2xl shadow-lg flex-col gap-1 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
            >
              <div className="flex items-center gap-3">
                <Beer className="w-7 h-7" />
                <span className="text-xl md:text-2xl">{t.home.modes.friends}</span>
              </div>
              <span className="text-sm text-orange-500 font-normal" data-testid="text-count-friends">
                {modeCounts.friends} {t.wheel.progress}
              </span>
            </Button>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Button
              onClick={() => setLocation("/wheel/family")}
              data-testid="button-mode-family"
              size="lg"
              className="w-full h-auto py-6 bg-white text-orange-600 font-bold rounded-2xl shadow-lg flex-col gap-1 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
            >
              <div className="flex items-center gap-3">
                <Users className="w-7 h-7" />
                <span className="text-xl md:text-2xl">{t.home.modes.family}</span>
              </div>
              <span className="text-sm text-orange-500 font-normal" data-testid="text-count-family">
                {modeCounts.family} {t.wheel.progress}
              </span>
            </Button>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Button
              onClick={() => setLocation("/wheel/couple")}
              data-testid="button-mode-couple"
              size="lg"
              className="w-full h-auto py-6 bg-white text-orange-600 font-bold rounded-2xl shadow-lg flex-col gap-1 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
            >
              <div className="flex items-center gap-3">
                <Heart className="w-7 h-7" />
                <span className="text-xl md:text-2xl">{t.home.modes.couple}</span>
              </div>
              <span className="text-sm text-orange-500 font-normal" data-testid="text-count-couple">
                {modeCounts.couple} {t.wheel.progress}
              </span>
            </Button>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Button
              onClick={() => setLocation(premiumState?.isPremium ? "/party-setup" : "/premium")}
              data-testid="button-mode-custom"
              size="lg"
              className="w-full h-auto py-6 bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-bold rounded-2xl shadow-lg flex-col gap-1 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
            >
              <div className="flex items-center gap-3">
                {premiumState?.isPremium ? <Crown className="w-7 h-7" /> : <Lock className="w-7 h-7" />}
                <span className="text-xl md:text-2xl">{t.home.modes.custom}</span>
              </div>
              <span className="text-sm text-white/90 font-normal" data-testid="text-count-custom">
                {modeCounts.custom} {t.wheel.progress}
              </span>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
