import { useLocation } from "wouter";
import { ArrowLeft, Sparkles, Edit3, Zap, Crown, RotateCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { type PremiumState } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function PremiumPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: premiumState, isLoading } = useQuery<PremiumState>({
    queryKey: ["/api/premium"],
  });

  const unlockMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest<PremiumState>("POST", "/api/premium", { isPremium: true });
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
      <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
        <div className="text-center">
          <Sparkles className="w-16 h-16 text-white mx-auto mb-4" data-testid="icon-premium-success" />
          <h2 className="text-4xl font-bold text-white mb-4" data-testid="text-premium-activated">Premium activé !</h2>
          <p className="text-xl text-white/90" data-testid="text-redirecting">Redirection en cours...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 px-6 py-12">
      <Button
        onClick={() => setLocation("/")}
        data-testid="button-back-premium"
        variant="ghost"
        size="icon"
        className="absolute top-4 left-4 bg-white/20 text-white rounded-xl"
      >
        <ArrowLeft className="w-6 h-6" />
      </Button>

      <div className="max-w-md mx-auto pt-8">
        <div className="text-center pb-8">
          <Crown className="w-16 h-16 text-white mx-auto mb-4" data-testid="icon-premium-crown" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 drop-shadow-lg" data-testid="text-premium-title">
            Premium
          </h1>
          <p className="text-lg text-white/90" data-testid="text-premium-subtitle">
            Débloque tous les avantages !
          </p>
        </div>

        <div className="space-y-6 mb-8">
          <Card className="rounded-2xl shadow-lg" data-testid="card-benefit-custom">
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

          <Card className="rounded-2xl shadow-lg" data-testid="card-benefit-unlimited">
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

          <Card className="rounded-2xl shadow-lg" data-testid="card-benefit-exclusive">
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
        </div>

        <Button
          onClick={handleUnlock}
          disabled={unlockMutation.isPending}
          data-testid="button-unlock-premium"
          size="lg"
          className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-bold text-xl rounded-2xl shadow-lg"
        >
          <Sparkles className="w-6 h-6 mr-3" />
          <span data-testid="text-unlock-status">{unlockMutation.isPending ? "Débloquage..." : "Débloquer Premium"}</span>
        </Button>

        <p className="text-center text-white/70 text-sm mt-4" data-testid="text-demo-notice">
          Version démo : débloquage instantané
        </p>
      </div>
    </div>
  );
}
