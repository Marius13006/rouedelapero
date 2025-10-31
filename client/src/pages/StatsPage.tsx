import { useLocation } from "wouter";
import { ArrowLeft, Trophy, Beer, Target, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useQuery, useMutation } from "@tanstack/react-query";
import type { GameParty } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

export default function StatsPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { t } = useLanguage();
  
  const searchParams = new URLSearchParams(window.location.search);
  const partyId = searchParams.get('partyId');

  const { data: party, isLoading } = useQuery<GameParty>({
    queryKey: ['/api/party', partyId],
    enabled: !!partyId,
    queryFn: async () => {
      const res = await fetch(`/api/party/${partyId}`);
      if (!res.ok) throw new Error('Party not found');
      return res.json();
    },
  });

  const addDrinkMutation = useMutation({
    mutationFn: async ({ playerId, newCount }: { playerId: string; newCount: number }) => {
      const res = await apiRequest("POST", `/api/party/${partyId}/player/${playerId}/drinks`, {
        drinksCount: newCount,
      });
      return await res.json() as GameParty;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/party', partyId] });
    },
    onError: () => {
      toast({
        title: t.common.error,
        description: t.common.error,
        variant: "destructive",
      });
    },
  });

  if (!partyId) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
        <div className="text-center">
          <p className="text-xl text-white/90">{t.stats.noParty}</p>
          <Button
            onClick={() => setLocation("/")}
            className="mt-4"
            data-testid="button-home-error"
          >
            Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
        <div className="text-center">
          <Crown className="w-16 h-16 text-white animate-pulse mx-auto mb-4" />
          <p className="text-xl text-white/90" data-testid="text-loading-stats">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  if (!party) {
    return null;
  }

  const handleAddDrink = (playerId: string, currentCount: number) => {
    addDrinkMutation.mutate({
      playerId,
      newCount: currentCount + 1,
    });
  };

  const totalDrinks = party.players.reduce((sum, player) => sum + player.drinksCount, 0);
  const totalChallenges = party.challengesCompletedCount;
  const topDrinker = party.players.reduce((prev, current) => 
    current.drinksCount > prev.drinksCount ? current : prev
  );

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
          onClick={() => setLocation(`/wheel/custom?partyId=${partyId}`)}
          data-testid="button-back-stats"
          variant="ghost"
          size="icon"
          className="absolute top-4 left-4 bg-white/20 text-white rounded-xl hover:bg-white/30 hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
      </motion.div>

      <div className="max-w-4xl mx-auto pt-16">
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
            <Trophy className="w-16 h-16 text-yellow-300" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2 font-quicksand">
            Statistiques de la Partie
          </h1>
          <p className="text-white/90 text-lg">
            Qui mène la danse ? 🎉
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.div variants={itemVariants}>
            <Card className="bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Target className="w-5 h-5 text-orange-600" />
                  Résumé de la partie
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-3xl font-bold text-orange-600" data-testid="text-total-drinks">
                      {totalDrinks}
                    </p>
                    <p className="text-sm text-gray-600">Gorgées totales</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-orange-600" data-testid="text-total-challenges">
                      {totalChallenges}
                    </p>
                    <p className="text-sm text-gray-600">Défis réalisés</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-orange-600" data-testid="text-player-count">
                      {party.players.length}
                    </p>
                    <p className="text-sm text-gray-600">Joueurs</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {topDrinker.drinksCount > 0 && (
            <motion.div variants={itemVariants}>
              <Card className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Trophy className="w-12 h-12 mx-auto mb-2" />
                    <h3 className="text-xl font-bold mb-1">Champion de la soirée</h3>
                    <p className="text-2xl font-black" data-testid="text-top-drinker">
                      {topDrinker.name}
                    </p>
                    <p className="text-sm opacity-90">
                      {topDrinker.drinksCount} gorgée{topDrinker.drinksCount > 1 ? 's' : ''}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          <motion.div variants={itemVariants}>
            <Card className="bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Beer className="w-5 h-5 text-orange-600" />
                  Joueurs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {party.players.map((player, index) => (
                    <motion.div
                      key={player.id}
                      variants={itemVariants}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover-elevate"
                      data-testid={`player-stats-${index}`}
                    >
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900" data-testid={`player-name-${index}`}>
                          {player.name}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {player.challengesCompleted.length} défi{player.challengesCompleted.length > 1 ? 's' : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-orange-600" data-testid={`player-drinks-${index}`}>
                            {player.drinksCount}
                          </p>
                          <p className="text-xs text-gray-500">gorgée{player.drinksCount > 1 ? 's' : ''}</p>
                        </div>
                        <Button
                          onClick={() => handleAddDrink(player.id, player.drinksCount)}
                          data-testid={`button-add-drink-${index}`}
                          size="sm"
                          disabled={addDrinkMutation.isPending}
                          className="bg-orange-500 hover:bg-orange-600 text-white hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95"
                        >
                          <Beer className="w-4 h-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {party.bonusUsed && (
            <motion.div variants={itemVariants}>
              <Card className="bg-purple-100 border-2 border-purple-300">
                <CardContent className="pt-6 text-center">
                  <p className="text-purple-900 font-semibold">
                    ⚡ Roue Bonus utilisée pendant cette partie
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
