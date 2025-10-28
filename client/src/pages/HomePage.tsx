import { useLocation } from "wouter";
import { Beer, Users, Heart, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-12 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
      <div className="w-full max-w-md mx-auto text-center">
        <div className="py-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Beer className="w-14 h-14 text-white" />
            <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
              La Roue de l'Apéro
            </h1>
            <Beer className="w-14 h-14 text-white" />
          </div>
          <p className="text-xl md:text-2xl text-white/90 font-medium">
            Choisis ton mode de jeu :
          </p>
        </div>

        <div className="flex flex-col gap-6 pb-12">
          <Button
            onClick={() => setLocation("/wheel/friends")}
            data-testid="button-mode-friends"
            size="lg"
            className="w-full bg-white text-orange-600 font-bold text-xl md:text-2xl rounded-2xl shadow-lg"
          >
            <Beer className="w-7 h-7 mr-3" />
            <span>Apéro entre amis</span>
          </Button>

          <Button
            onClick={() => setLocation("/wheel/family")}
            data-testid="button-mode-family"
            size="lg"
            className="w-full bg-white text-orange-600 font-bold text-xl md:text-2xl rounded-2xl shadow-lg"
          >
            <Users className="w-7 h-7 mr-3" />
            <span>Famille</span>
          </Button>

          <Button
            onClick={() => setLocation("/wheel/couple")}
            data-testid="button-mode-couple"
            size="lg"
            className="w-full bg-white text-orange-600 font-bold text-xl md:text-2xl rounded-2xl shadow-lg"
          >
            <Heart className="w-7 h-7 mr-3" />
            <span>Couple</span>
          </Button>

          <Button
            onClick={() => setLocation("/premium")}
            data-testid="button-mode-custom"
            size="lg"
            className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-bold text-xl md:text-2xl rounded-2xl shadow-lg"
          >
            <Lock className="w-7 h-7 mr-3" />
            <span>Personnalisé (Premium)</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
