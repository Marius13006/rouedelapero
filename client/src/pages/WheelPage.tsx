// client/src/pages/WheelPage.tsx  (ou remplace le fichier existant contenant le composant WheelPage)
import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import { ArrowLeft, RotateCw, Zap, Trophy } from "lucide-react";
import { challenges, bonusChallenges, type GameMode, type PremiumState, type GameParty } from "@shared/schema";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import wheelImage from "@assets/generated_images/Festive_colorful_spinning_wheel_534690da.png";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { getChallengeText } from "@/lib/challenges-i18n";
import { buildWheelItems, upsertCustomChallenge } from "@/lib/challenges-utils";

export default function WheelPage() {
  const [, params] = useRoute("/wheel/:mode");
  const [, setLocation] = useLocation();
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [showBonusWheel, setShowBonusWheel] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  const mode = params?.mode as GameMode;

  // Récupérer le partyId depuis l'URL
  const searchParams = new URLSearchParams(window.location.search);
  const partyId = searchParams.get('partyId');

  const { data: premiumState, isLoading } = useQuery<PremiumState>({
    queryKey: ["/api/premium"],
    enabled: mode === "custom",
  });

  const { data: party } = useQuery<GameParty>({
    queryKey: ['/api/party', partyId],
    enabled: !!partyId && mode === "custom",
    queryFn: async () => {
      const res = await fetch(`/api/party/${partyId}`);
      if (!res.ok) throw new Error('Party not found');
      return res.json();
    },
  });

  const markBonusUsedMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", `/api/party/${partyId}/bonus`, {});
      return await res.json() as GameParty;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/party', partyId] });
    },
  });

  useEffect(() => {
    if (!mode || !challenges[mode]) {
      setLocation("/");
    }
  }, [mode, setLocation]);

  useEffect(() => {
    if (mode === "custom" && !isLoading && !premiumState?.isPremium) {
      setLocation("/premium");
    }
  }, [mode, isLoading, premiumState, setLocation]);

  if (!mode || !challenges[mode]) {
    return null;
  }

  if (mode === "custom" && isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
        <div className="text-center">
          <RotateCw className="w-16 h-16 text-white animate-spin mx-auto mb-4" />
          <p className="text-xl text-white/90" data-testid="text-loading">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  if (mode === "custom" && !premiumState?.isPremium) {
    return null;
  }

  const modeLabels: Record<GameMode, string> = {
    friends: t.home.modes.friends,
    family: t.home.modes.family,
    couple: t.home.modes.couple,
    custom: t.home.modes.custom,
  };

  // Préparer ids et items (textes lisibles) pour la roue
  const ids = challenges[mode].map((c) => c.id);

  // Déduire la langue depuis le context t si possible, sinon fallback 'fr'
  const currentLang = ((t as any).lang || (t as any).locale || "fr") as any;
  const items = buildWheelItems(ids, currentLang);

  // debug rapide (supprimer en prod si tu veux)
  useEffect(() => {
    console.log("Wheel items preview:", items.slice(0, 12));
  }, [items]);

  // initialisation test (facultatif) : met un custom_24 pour vérification.
  useEffect(() => {
    upsertCustomChallenge("custom_24", {
      fr: "Fais un tour sur toi-même et bois",
      en: "Spin around and take a sip",
      es: "Gira sobre ti mismo y bebe",
      de: "Dreh dich im Kreis und trink",
      it: "Gira su te stesso e bevi",
      pt: "Gire em torno de si e beba",
    });
  }, []);

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);

    // sélectionne un item lisible (id + text)
    const randomIndex = Math.floor(Math.random() * items.length);
    const randomItem = items[randomIndex];

    const spins = 5 + Math.random() * 3;
    const newRotation = rotation + (360 * spins) + Math.random() * 360;

    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const redirectUrl = partyId 
        ? `/result/${mode}/${encodeURIComponent(randomItem.id)}?partyId=${partyId}`
        : `/result/${mode}/${encodeURIComponent(randomItem.id)}`;
      setLocation(redirectUrl);
    }, 4500);
  };

  const handleBonusSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setShowBonusWheel(false);

    const randomBonus = bonusChallenges[Math.floor(Math.random() * bonusChallenges.length)];
    const spins = 5 + Math.random() * 3;
    const newRotation = rotation + (360 * spins) + Math.random() * 360;

    setRotation(newRotation);

    // Marquer le bonus comme utilisé
    if (partyId) {
      markBonusUsedMutation.mutate();
    }

    setTimeout(() => {
      setIsSpinning(false);
      const redirectUrl = partyId 
        ? `/result/${mode}/${encodeURIComponent(randomBonus.id)}?partyId=${partyId}&bonus=true`
        : `/result/${mode}/${encodeURIComponent(randomBonus.id)}`;
      setLocation(redirectUrl);
    }, 4500);
  };

  const canUseBonus = mode === "custom" && partyId && party && !party.bonusUsed;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col bg-gradient-to-br from-orange-500 via-orange-600 to-red-600"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          onClick={() => setLocation("/")}
          data-testid="button-back"
          variant="ghost"
          size="icon"
          className="absolute top-4 left-4 bg-white/20 text-white rounded-xl z-10 hover:bg-white/30 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
      </motion.div>

      {partyId && party && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 right-4 z-10"
        >
          <Button
            onClick={() => setLocation(`/stats?partyId=${partyId}`)}
            data-testid="button-stats"
            variant="ghost"
            size="icon"
            className="bg-white/20 text-white rounded-xl hover:bg-white/30 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
          >
            <Trophy className="w-6 h-6" />
          </Button>
        </motion.div>
      )}

      <motion.div
        className="pt-16 pb-6 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg" data-testid="text-mode-label">
          {modeLabels[mode]}
        </h2>
        {party && (
          <>
            <p className="text-white/90 text-sm mt-2" data-testid="text-players-count">
              {party.players.length} {t.wheel.players}
            </p>
            {party.targetChallenges && (
              <div className="mt-2 inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <p className="text-white font-semibold text-sm" data-testid="text-progress">
                  {party.challengesCompletedCount} / {party.targetChallenges} {t.wheel.progress}
                </p>
              </div>
            )}
          </>
        )}
      </motion.div>

      <div className="flex-grow flex flex-col items-center justify-center px-4">
        <motion.div
          className="relative w-80 h-80 md:w-96 md:h-96"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 z-10">
            <motion.div
              className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-white drop-shadow-lg"
              data-testid="arrow-indicator"
              animate={isSpinning ? {
                y: [0, 5, 0],
              } : {}}
              transition={{
                duration: 0.3,
                repeat: isSpinning ? Infinity : 0,
                ease: "easeInOut",
              }}
            />
          </div>

          <div className="w-full h-full">
            <motion.img
              src={wheelImage}
              alt="Roue de l'apéro"
              data-testid="img-wheel"
              className="w-full h-full object-contain drop-shadow-2xl"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: isSpinning ? 'transform 4.5s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none',
                mixBlendMode: 'multiply',
              }}
              animate={isSpinning ? {
                filter: ["brightness(1)", "brightness(1.1)", "brightness(1)"],
              } : {}}
              transition={{
                duration: 0.5,
                repeat: isSpinning ? Infinity : 0,
              }}
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="pb-12 px-4 flex flex-col gap-4 items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Button
          onClick={handleSpin}
          disabled={isSpinning}
          data-testid="button-spin"
          size="lg"
          className="min-w-64 bg-white text-orange-600 font-bold text-xl rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95 disabled:scale-100"
        >
          <RotateCw className={`w-6 h-6 mr-2 ${isSpinning ? 'animate-spin' : ''}`} />
          <span data-testid="text-spin-status">{isSpinning ? t.wheel.spinning : t.wheel.spinButton}</span>
        </Button>

        {canUseBonus && (
          <Button
            onClick={() => setShowBonusWheel(true)}
            data-testid="button-bonus"
            disabled={isSpinning}
            variant="secondary"
            className="min-w-64 bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-bold text-lg rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
          >
            <Zap className="w-5 h-5 mr-2" />
            {t.wheel.bonusButton}
          </Button>
        )}
      </motion.div>

      <AnimatePresence>
        {showBonusWheel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowBonusWheel(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-md w-full"
              data-testid="modal-bonus"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Zap className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {t.wheel.bonusTitle}
                </h3>
                <p className="text-gray-600 mb-6">
                  {t.wheel.bonusDescription}
                </p>
                <div className="flex gap-3">
                  <Button
                    onClick={() => setShowBonusWheel(false)}
                    data-testid="button-cancel-bonus"
                    variant="outline"
                    className="flex-1 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
                  >
                    {t.wheel.cancel}
                  </Button>
                  <Button
                    onClick={handleBonusSpin}
                    data-testid="button-confirm-bonus"
                    className="flex-1 bg-gradient-to-r from-yellow-400 to-amber-500 text-white hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
                  >
                    {t.wheel.launch}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
