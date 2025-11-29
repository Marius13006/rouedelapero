import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Crown, Plus, Trash2, Users, ArrowLeft, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation, useQuery } from "@tanstack/react-query";
import type { GameParty, PremiumState } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";

export default function PartySetupPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [playerNames, setPlayerNames] = useState<string[]>(["", ""]);
  const [targetChallenges, setTargetChallenges] = useState<number | undefined>(undefined);
  const [customTarget, setCustomTarget] = useState<string>("");

  // Vérifier si premium
  const { data: premiumState } = useQuery<PremiumState>({
    queryKey: ['/api/premium'],
  });

  // Rediriger si pas premium
  useEffect(() => {
    if (premiumState && !premiumState.isPremium) {
      setLocation("/premium");
    }
  }, [premiumState, setLocation]);

  const createPartyMutation = useMutation({
    mutationFn: async (data: { names: string[]; targetChallenges?: number }) => {
      const players = data.names.map((name, index) => ({
        id: `player_${Date.now()}_${index}`,
        name: name.trim(),
        drinksCount: 0,
        challengesCompleted: [],
      }));

      const res = await apiRequest("POST", "/api/party", { 
        players,
        targetChallenges: data.targetChallenges,
      });
      return await res.json() as GameParty;
    },
    onSuccess: (party) => {
      queryClient.invalidateQueries({ queryKey: ['/api/party'] });
      toast({
        title: t.partySetup.startButton,
        description: `${party.players.length} ${t.wheel.players}`,
      });
      // Rediriger vers la roue custom avec l'ID de la partie
      setLocation(`/wheel/custom?partyId=${party.id}`);
    },
    onError: () => {
      toast({
        title: t.common.error,
        description: t.common.error,
        variant: "destructive",
      });
    },
  });

  const addPlayer = () => {
    if (playerNames.length < 10) {
      setPlayerNames([...playerNames, ""]);
    } else {
      toast({
        title: t.common.error,
        description: t.partySetup.maxPlayers,
        variant: "destructive",
      });
    }
  };

  const removePlayer = (index: number) => {
    if (playerNames.length > 2) {
      setPlayerNames(playerNames.filter((_, i) => i !== index));
    } else {
      toast({
        title: t.common.error,
        description: t.partySetup.minPlayers,
        variant: "destructive",
      });
    }
  };

  const updatePlayerName = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const handleStartParty = () => {
    const validNames = playerNames.filter(name => name.trim() !== "");
    
    if (validNames.length < 2) {
      toast({
        title: t.common.error,
        description: t.partySetup.errors.minPlayers,
        variant: "destructive",
      });
      return;
    }

    // Vérifier les doublons
    const uniqueNames = new Set(validNames.map(n => n.trim().toLowerCase()));
    if (uniqueNames.size !== validNames.length) {
      toast({
        title: t.common.error,
        description: t.partySetup.errors.uniqueNames,
        variant: "destructive",
      });
      return;
    }

    createPartyMutation.mutate({ 
      names: validNames,
      targetChallenges: targetChallenges,
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (!premiumState?.isPremium) {
    return null; // Ou un loader
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 p-4 md:p-8"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          onClick={() => setLocation("/")}
          data-testid="button-back-setup"
          variant="ghost"
          size="icon"
          className="absolute top-4 left-4 bg-white/20 text-white rounded-xl hover:bg-white/30 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
      </motion.div>

      <div className="max-w-2xl mx-auto pt-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="inline-block mb-4"
          >
            <Crown className="w-16 h-16 text-yellow-300" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2 font-quicksand">
            {t.partySetup.title}
          </h1>
          <p className="text-white/90 text-lg">
            {t.partySetup.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          <Card className="p-6 bg-white/95 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-6">
              <Users className="w-5 h-5 text-orange-600" />
              <h2 className="text-xl font-bold text-gray-900">
                {t.partySetup.playersSection} ({playerNames.length})
              </h2>
            </div>

            <div className="space-y-3">
              {playerNames.map((name, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex gap-2"
                >
                  <Input
                    type="text"
                    placeholder={`${t.partySetup.playersSection} ${index + 1}`}
                    value={name}
                    onChange={(e) => updatePlayerName(index, e.target.value)}
                    data-testid={`input-player-${index}`}
                    className="flex-1"
                    maxLength={20}
                  />
                  <Button
                    onClick={() => removePlayer(index)}
                    data-testid={`button-remove-player-${index}`}
                    variant="ghost"
                    size="icon"
                    disabled={playerNames.length <= 2}
                    className="hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </Button>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants} className="mt-4">
              <Button
                onClick={addPlayer}
                data-testid="button-add-player"
                variant="outline"
                className="w-full border-2 border-dashed border-orange-300 hover:border-orange-500 hover:bg-orange-50 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
                disabled={playerNames.length >= 10}
              >
                <Plus className="w-5 h-5 mr-2" />
                {t.partySetup.addPlayer}
              </Button>
            </motion.div>
          </Card>

          <Card className="p-6 bg-white/95 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-orange-600" />
              <h2 className="text-xl font-bold text-gray-900">
                {t.partySetup.targetSection}
              </h2>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              {t.partySetup.targetDescription}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={() => {
                  setTargetChallenges(10);
                  setCustomTarget("");
                }}
                data-testid="button-target-10"
                variant={targetChallenges === 10 ? "default" : "outline"}
                className={`hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95 ${
                  targetChallenges === 10 ? "bg-orange-500" : ""
                }`}
              >
                10 {t.wheel.progress}
              </Button>
              <Button
                onClick={() => {
                  setTargetChallenges(20);
                  setCustomTarget("");
                }}
                data-testid="button-target-20"
                variant={targetChallenges === 20 ? "default" : "outline"}
                className={`hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95 ${
                  targetChallenges === 20 ? "bg-orange-500" : ""
                }`}
              >
                20 {t.wheel.progress}
              </Button>
              <div className="relative">
                <Input
                  type="number"
                  placeholder={t.partySetup.customPlaceholder}
                  value={customTarget}
                  onChange={(e) => {
                    const value = e.target.value;
                    setCustomTarget(value);
                    if (value && parseInt(value) > 0) {
                      setTargetChallenges(parseInt(value));
                    }
                  }}
                  data-testid="input-custom-target"
                  className="h-full text-center font-medium"
                  min="1"
                  max="999"
                />
              </div>
              <Button
                onClick={() => {
                  setTargetChallenges(undefined);
                  setCustomTarget("");
                }}
                data-testid="button-target-unlimited"
                variant={targetChallenges === undefined ? "default" : "outline"}
                className={`hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95 ${
                  targetChallenges === undefined ? "bg-orange-500" : ""
                }`}
              >
                {t.partySetup.unlimited}
              </Button>
            </div>
          </Card>

          <motion.div variants={itemVariants}>
            <Button
              onClick={handleStartParty}
              data-testid="button-start-party"
              disabled={createPartyMutation.isPending}
              className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-xl font-bold py-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
            >
              {createPartyMutation.isPending ? (
                t.common.loading
              ) : (
                <>
                  <Crown className="w-6 h-6 mr-2" />
                  {t.partySetup.startButton}
                </>
              )}
            </Button>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-4 bg-white/90 backdrop-blur-sm">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Crown className="w-4 h-4 text-yellow-600" />
                {t.partySetup.premiumAdvantages}
              </h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• {t.premium.features.challenges}</li>
                <li>• {t.premium.features.bonusWheel}</li>
                <li>• {t.premium.features.stats}</li>
                <li>• {t.premium.features.history}</li>
              </ul>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
