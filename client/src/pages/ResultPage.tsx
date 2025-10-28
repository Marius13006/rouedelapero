import { useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import { Home, RotateCcw, Share2, Beer, Users, Heart, Sparkles } from "lucide-react";
import { type GameMode } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ResultPage() {
  const [, params] = useRoute("/result/:mode/:challenge");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const mode = params?.mode as GameMode;
  const challenge = params?.challenge ? decodeURIComponent(params.challenge) : "";

  useEffect(() => {
    if (!mode || !challenge) {
      setLocation("/");
    }
  }, [mode, challenge, setLocation]);

  if (!mode || !challenge) {
    return null;
  }

  const modeIcons: Record<GameMode, React.ReactNode> = {
    friends: <Beer className="w-16 h-16 text-orange-600" data-testid="icon-mode-friends" />,
    family: <Users className="w-16 h-16 text-orange-600" data-testid="icon-mode-family" />,
    couple: <Heart className="w-16 h-16 text-orange-600" data-testid="icon-mode-couple" />,
    custom: <Sparkles className="w-16 h-16 text-orange-600" data-testid="icon-mode-custom" />,
  };

  const handleShare = async () => {
    const shareText = `La Roue de l'Apéro : ${challenge}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: "La Roue de l'Apéro",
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
      title: "Copié !",
      description: "Le défi a été copié dans le presse-papier.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-12 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
      <div className="w-full max-w-lg mx-auto">
        <Card className="rounded-3xl shadow-2xl mb-8" data-testid="card-challenge-result">
          <CardContent className="p-8 md:p-12">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                {modeIcons[mode]}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-600 mb-6" data-testid="text-challenge-title">
                Ton défi :
              </h2>
              <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-relaxed" data-testid="text-challenge-content">
                {challenge}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4 max-w-sm mx-auto">
          <Button
            onClick={() => setLocation(`/wheel/${mode}`)}
            data-testid="button-spin-again"
            size="lg"
            className="w-full bg-white text-orange-600 font-bold text-lg rounded-xl shadow-lg"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            <span>Refaire tourner</span>
          </Button>

          <Button
            onClick={() => setLocation("/")}
            data-testid="button-home"
            variant="secondary"
            className="w-full bg-white/90 text-orange-600 font-semibold text-lg rounded-xl shadow-md"
          >
            <Home className="w-5 h-5 mr-2" />
            <span>Accueil</span>
          </Button>

          <Button
            onClick={handleShare}
            data-testid="button-share"
            variant="secondary"
            className="w-full bg-white/90 text-orange-600 font-semibold text-lg rounded-xl shadow-md"
          >
            <Share2 className="w-5 h-5 mr-2" />
            <span>Partager</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
