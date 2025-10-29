import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import { ArrowLeft, RotateCw } from "lucide-react";
import { challenges, type GameMode, type PremiumState } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import wheelImage from "@assets/generated_images/Festive_colorful_spinning_wheel_534690da.png";

export default function WheelPage() {
  const [, params] = useRoute("/wheel/:mode");
  const [, setLocation] = useLocation();
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const mode = params?.mode as GameMode;

  const { data: premiumState, isLoading } = useQuery<PremiumState>({
    queryKey: ["/api/premium"],
    enabled: mode === "custom",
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
          <p className="text-xl text-white/90" data-testid="text-loading">Vérification...</p>
        </div>
      </div>
    );
  }

  if (mode === "custom" && !premiumState?.isPremium) {
    return null;
  }

  const modeLabels: Record<GameMode, string> = {
    friends: "Apéro entre amis",
    family: "Famille",
    couple: "Couple",
    custom: "Personnalisé",
  };

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    
    const randomChallenge = challenges[mode][Math.floor(Math.random() * challenges[mode].length)];
    const spins = 5 + Math.random() * 3;
    const newRotation = rotation + (360 * spins) + Math.random() * 360;
    
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setLocation(`/result/${mode}/${encodeURIComponent(randomChallenge.text)}`);
    }, 4000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
      <Button
        onClick={() => setLocation("/")}
        data-testid="button-back"
        variant="ghost"
        size="icon"
        className="absolute top-4 left-4 bg-white/20 text-white rounded-xl z-10"
      >
        <ArrowLeft className="w-6 h-6" />
      </Button>

      <div className="pt-16 pb-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg" data-testid="text-mode-label">
          {modeLabels[mode]}
        </h2>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center px-4">
        <div className="relative w-80 h-80 md:w-96 md:h-96">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 z-10">
            <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-white drop-shadow-lg" data-testid="arrow-indicator" />
          </div>
          
          <div className="w-full h-full">
            <img
              src={wheelImage}
              alt="Roue de l'apéro"
              data-testid="img-wheel"
              className="w-full h-full object-contain drop-shadow-2xl"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: isSpinning ? 'transform 4s cubic-bezier(0.25, 0.1, 0.25, 1)' : 'none',
                mixBlendMode: 'multiply',
              }}
            />
          </div>
        </div>
      </div>

      <div className="pb-12 px-4 flex justify-center">
        <Button
          onClick={handleSpin}
          disabled={isSpinning}
          data-testid="button-spin"
          size="lg"
          className="min-w-64 bg-white text-orange-600 font-bold text-xl rounded-2xl shadow-lg"
        >
          <RotateCw className={`w-6 h-6 mr-2 ${isSpinning ? 'animate-spin' : ''}`} />
          <span data-testid="text-spin-status">{isSpinning ? "La roue tourne..." : "Tourner la roue"}</span>
        </Button>
      </div>
    </div>
  );
}
