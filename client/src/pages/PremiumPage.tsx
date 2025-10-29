import { useLocation } from "wouter";
import { ArrowLeft, Sparkles, Edit3, Zap, Crown, RotateCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { type PremiumState } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function PremiumPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: premiumState, isLoading } = useQuery<PremiumState>({
    queryKey: ["/api/premium"],
  });

  const unlockMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/premium", { isPremium: true });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/premium"] });
      toast({
        title: "Premium débloqué !",
        description: "Tu peux maintenant créer tes propres défis personnalisés !",
      });
      
      setTimeout(() => {
        setLocation("/wheel/custom");
      }, 1500);
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Réessaie plus tard.",
        variant: "destructive",
      });
    },
  });

  const handleUnlock = () => {
    unlockMutation.mutate();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
        <div className="text-center">
          <RotateCw className="w-16 h-16 text-white animate-spin mx-auto mb-4" />
          <p className="text-xl text-white/90" data-testid="text-loading-premium">Chargement...</p>
        </div>
      </div>
    );
  }

  if (premiumState?.isPremium || unlockMutation.isSuccess) {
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
            Premium activé !
          </motion.h2>
          <motion.p
            className="text-xl text-white/90"
            data-testid="text-redirecting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Redirection en cours...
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
            Premium
          </h1>
          <p className="text-lg text-white/90" data-testid="text-premium-subtitle">
            Débloque tous les avantages !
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
                      Défis personnalisés
                    </h3>
                    <p className="text-gray-600">
                      Crée tes propres défis uniques et surprends tes amis !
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
                      Accès illimité
                    </h3>
                    <p className="text-gray-600">
                      Profite de tous les modes sans restrictions !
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
                      Contenu exclusif
                    </h3>
                    <p className="text-gray-600">
                      Accède à des défis exclusifs premium !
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
            disabled={unlockMutation.isPending}
            data-testid="button-unlock-premium"
            size="lg"
            className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-bold text-xl rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 active:scale-95 disabled:scale-100"
          >
            <Sparkles className="w-6 h-6 mr-3" />
            <span data-testid="text-unlock-status">{unlockMutation.isPending ? "Débloquage..." : "Débloquer Premium"}</span>
          </Button>

          <p className="text-center text-white/70 text-sm mt-4" data-testid="text-demo-notice">
            Version démo : débloquage instantané
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
