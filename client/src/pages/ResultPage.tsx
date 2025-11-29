import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import { Home, RotateCcw, Share2, Beer, Users, Heart, Sparkles, Zap } from "lucide-react";
import { type GameMode, type GameParty } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLanguage } from "@/contexts/LanguageContext";
import { getChallengeTextWithCustom } from "@/lib/challenge-utils";

export default function ResultPage() {
  const [, params] = useRoute("/result/:mode/:challenge");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { t, language } = useLanguage();
  const [selectedPlayers, setSelectedPlayers] = useState<Set<string>>(new Set());

  const mode = params?.mode as GameMode;
  const challengeId = params?.challenge ? decodeURIComponent(params.challenge) : "";
  const challengeText = getChallengeTextWithCustom(challengeId, language as any);
  
  const searchParams = new URLSearchParams(window.location.search);
  const partyId = searchParams.get('partyId');
  const isBonus = searchParams.get('bonus') === 'true';

  const { data: party } = useQuery<GameParty>({
    queryKey: ['/api/party', partyId],
    enabled: !!partyId,
    queryFn: async () => {
      const res = await fetch(`/api/party/${partyId}`);
      if (!res.ok) throw new Error('Party not found');
      return res.json();
    },
  });

  const addDrinksMutation = useMutation({
    mutationFn: async (playerIds: string[]) => {
      if (!party) return;
      
      // Incrémenter le compteur de défis au niveau de la partie (une seule fois)
      await apiRequest("POST", `/api/party/${partyId}/challenge-count`, {});
      
      const promises = playerIds.map(async (playerId) => {
        const player = party.players.find(p => p.id === playerId);
        if (!player) return;
        
        // Ajouter une gorgée
        const drinksRes = await apiRequest("POST", `/api/party/${partyId}/player/${playerId}/drinks`, {
          drinksCount: player.drinksCount + 1,
        });
        
        // Enregistrer le défi dans l'historique
        const challengeRes = await apiRequest("POST", `/api/party/${partyId}/player/${playerId}/challenge`, {
          challenge: challengeText,
        });
        
        return Promise.all([drinksRes.json(), challengeRes.json()]);
      });

      await Promise.all(promises);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/party', partyId] });
      toast({
        title: t.result.success.drinksAdded,
        description: `${selectedPlayers.size} ${t.wheel.players}`,
      });
      setSelectedPlayers(new Set());
      
      // Rediriger vers la roue pour continuer à jouer
      const backUrl = partyId ? `/wheel/custom?partyId=${partyId}` : `/wheel/${mode}`;
      setTimeout(() => setLocation(backUrl), 800);
    },
  });

  useEffect(() => {
    if (!mode || !challengeId) {
      setLocation("/");
    }
  }, [mode, challengeId, setLocation]);

  if (!mode || !challengeId) {
    return null;
  }

  const modeIcons: Record<GameMode, React.ReactNode> = {
    friends: <Beer data-testid="icon-mode-friends" />,
    family: <Users data-testid="icon-mode-family" />,
    couple: <Heart data-testid="icon-mode-couple" />,
    custom: <Sparkles data-testid="icon-mode-custom" />,
  };

  const handleShare = async () => {
    const shareText = `${t.home.title} : ${challengeText}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: t.home.title,
          text: shareText,
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          copyToClipboard(shareText);
        }
      }
    } else {
      copyToClipboard(shareText);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: t.result.share,
      description: t.result.share,
    });
  };

  const togglePlayerSelection = (playerId: string) => {
    const newSelected = new Set(selectedPlayers);
    if (newSelected.has(playerId)) {
      newSelected.delete(playerId);
    } else {
      newSelected.add(playerId);
    }
    setSelectedPlayers(newSelected);
  };

  const selectAllPlayers = () => {
    if (!party) return;
    const allPlayerIds = new Set(party.players.map(p => p.id));
    setSelectedPlayers(allPlayerIds);
  };

  const handleConfirmDrinks = () => {
    if (selectedPlayers.size === 0) {
      toast({
        title: t.common.error,
        description: t.result.selectPlayers,
        variant: "destructive",
      });
      return;
    }
    addDrinksMutation.mutate(Array.from(selectedPlayers));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  const backUrl = partyId ? `/wheel/custom?partyId=${partyId}` : `/wheel/${mode}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col justify-center items-center px-4 py-12 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600"
    >
      <div className="w-full max-w-lg mx-auto">
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: [0.34, 1.56, 0.64, 1],
          }}
        >
          <Card className="rounded-3xl shadow-2xl mb-8" data-testid="card-challenge-result">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-6">
                {isBonus && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="mb-4"
                  >
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-white px-4 py-2 rounded-full font-bold">
                      <Zap className="w-5 h-5" />
                      {t.result.bonusSpecial}
                    </div>
                  </motion.div>
                )}
                <motion.div
                  className="flex justify-center mb-4"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.3,
                    ease: "easeOut",
                  }}
                >
                  {/* Larger circular icon / party badge for better visibility */}
                  <div className="w-28 h-28 rounded-full bg-white/95 flex items-center justify-center shadow-2xl">
                    <div className="w-14 h-14 text-orange-600">
                      {modeIcons[mode]}
                    </div>
                  </div>
                </motion.div>
                <motion.h2
                  className="text-3xl md:text-4xl font-bold text-orange-600 mb-6"
                  data-testid="text-challenge-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  {isBonus ? t.result.yourBonus : t.result.yourChallenge}
                </motion.h2>
                <motion.p
                  className="text-xl md:text-2xl font-semibold text-gray-800 leading-relaxed"
                  data-testid="text-challenge-content"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  {challengeText}
                </motion.p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {party && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mb-6"
          >
            <Card className="bg-white/95 backdrop-blur-sm">
              <CardContent className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Beer className="w-5 h-5 text-orange-600" />
                  {t.result.whoDrank}
                </h3>
                
                <Button
                  onClick={selectAllPlayers}
                  data-testid="button-select-all"
                  variant="secondary"
                  className="w-full mb-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-semibold hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  {t.result.everyone}
                </Button>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  {party.players.map((player) => (
                    <Button
                      key={player.id}
                      onClick={() => togglePlayerSelection(player.id)}
                      data-testid={`button-select-player-${player.id}`}
                      variant={selectedPlayers.has(player.id) ? "default" : "outline"}
                      className={`w-full flex flex-col items-center justify-center h-auto py-3 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95 ${
                        selectedPlayers.has(player.id)
                          ? "bg-orange-500 text-white"
                          : ""
                      }`}
                    >
                      <span className="font-semibold">{player.name}</span>
                      <span className="text-xs opacity-80">
                        {player.drinksCount} 🍺
                      </span>
                    </Button>
                  ))}
                </div>
                <Button
                  onClick={handleConfirmDrinks}
                  data-testid="button-confirm-drinks"
                  disabled={selectedPlayers.size === 0 || addDrinksMutation.isLoading}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
                >
                  <Beer className="w-4 h-4 mr-2" />
                  {t.result.validate} ({selectedPlayers.size})
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <motion.div
          className="flex flex-col gap-4 max-w-sm mx-auto"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={buttonVariants}>
            <Button
              onClick={() => setLocation(backUrl)}
              data-testid="button-spin-again"
              size="lg"
              className="w-full bg-white text-orange-600 font-bold text-lg rounded-xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              <span>{t.result.spinAgain}</span>
            </Button>
          </motion.div>

          <motion.div variants={buttonVariants}>
            <Button
              onClick={() => setLocation("/")}
              data-testid="button-home"
              variant="secondary"
              className="w-full bg-white/90 text-orange-600 font-semibold text-lg rounded-xl shadow-md hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
            >
              <Home className="w-5 h-5 mr-2" />
              <span>{t.result.homeButton}</span>
            </Button>
          </motion.div>

          <motion.div variants={buttonVariants}>
            <Button
              onClick={handleShare}
              data-testid="button-share"
              variant="secondary"
              className="w-full bg-white/90 text-orange-600 font-semibold text-lg rounded-xl shadow-md hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
            >
              <Share2 className="w-5 h-5 mr-2" />
              <span>{t.result.shareButton}</span>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
