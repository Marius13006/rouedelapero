import { useLocation } from "wouter";
import { ArrowLeft, Sparkles, Edit3, Zap, Crown, RotateCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { type PremiumState } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { loadPremiumState, savePremiumState } from "@/lib/premium-state";
import { useState } from "react";

export default function PremiumPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [premiumState, setPremiumState] = useState<PremiumState>(() => loadPremiumState());
  // Local placeholders for loading/mutation state (was referencing undefined variables)
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const handleUnlock = () => {
    setIsPending(true);
    // simulate unlocking process
    setTimeout(() => {
      const newState = { isPremium: true };
      savePremiumState(newState);
      setPremiumState(newState);
      setIsPending(false);
      setIsSuccess(true);

      toast({
        title: t.premium.unlockButton,
        description: t.premium.features.challenges,
      });

      setTimeout(() => {
        // Direct user to premium management (local editor for custom questions)
        setLocation("/premium/manage");
      }, 800);
    }, 800);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
        <div className="text-center">
          <RotateCw className="w-16 h-16 text-white animate-spin mx-auto mb-4" />
          <p className="text-xl text-white/90" data-testid="text-loading-premium">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  if (premiumState?.isPremium || isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Sparkles className="w-16 h-16 text-white mx-auto mb-4" data-testid="icon-premium-success" />
          </motion.div>
          <motion.h2
            className="text-4xl font-bold text-white mb-4"
            data-testid="text-premium-activated"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {t.premium.unlockButton}!
          </motion.h2>
          <motion.p
            className="text-xl text-white/90"
            data-testid="text-redirecting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {t.common.loading}
          </motion.p>
        </div>
      </motion.div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 px-6 py-12"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          onClick={() => setLocation("/")}
          data-testid="button-back-premium"
          variant="ghost"
          size="icon"
          className="absolute top-4 left-4 bg-white/20 text-white rounded-xl hover:bg-white/30 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
      </motion.div>

      <div className="max-w-md mx-auto pt-8">
        <motion.div
          className="text-center pb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Crown className="w-16 h-16 text-white mx-auto mb-4" data-testid="icon-premium-crown" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 drop-shadow-lg" data-testid="text-premium-title">
            {t.premium.title}
          </h1>
          <p className="text-lg text-white/90" data-testid="text-premium-subtitle">
            {t.premium.subtitle}
          </p>
        </motion.div>

        <motion.div
          className="space-y-6 mb-8"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={cardVariants}>
            <Card className="rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300" data-testid="card-benefit-custom">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-orange-400 to-red-500 p-3 rounded-xl shrink-0">
                    <Edit3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      {t.premium.features.challenges}
                    </h3>
                    <p className="text-gray-600">
                      {t.premium.features.bonusWheel}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={cardVariants}>
            <Card className="rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300" data-testid="card-benefit-unlimited">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-orange-400 to-red-500 p-3 rounded-xl shrink-0">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      {t.premium.features.stats}
                    </h3>
                    <p className="text-gray-600">
                      {t.premium.features.history}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={cardVariants}>
            <Card className="rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300" data-testid="card-benefit-exclusive">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-orange-400 to-red-500 p-3 rounded-xl shrink-0">
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      {t.home.modes.custom}
                    </h3>
                    <p className="text-gray-600">
                      {t.premium.features.challenges}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Button
            onClick={handleUnlock}
            disabled={isPending}
            data-testid="button-unlock-premium"
            size="lg"
            className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-bold text-xl rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95 disabled:opacity-70"
          >
            <Sparkles className="w-6 h-6 mr-3" />
            <span data-testid="text-unlock-status">{isPending ? t.common.loading : t.premium.unlockButton}</span>
          </Button>

          <p className="text-center text-white/70 text-sm mt-4" data-testid="text-demo-notice">
            Demo version
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
