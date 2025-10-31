import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import HomePage from "@/pages/HomePage";
import WheelPage from "@/pages/WheelPage";
import ResultPage from "@/pages/ResultPage";
import PremiumPage from "@/pages/PremiumPage";
import PartySetupPage from "@/pages/PartySetupPage";
import StatsPage from "@/pages/StatsPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/wheel/:mode" component={WheelPage} />
      <Route path="/result/:mode/:challenge" component={ResultPage} />
      <Route path="/premium" component={PremiumPage} />
      <Route path="/party-setup" component={PartySetupPage} />
      <Route path="/stats" component={StatsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
