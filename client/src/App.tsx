import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Privileges from "@/pages/privileges";
import Events from "@/pages/events";
import Concierge from "@/pages/concierge";
import Verify from "@/pages/verify";
import { useEffect } from "react";
import { useTelegram } from "@/lib/telegram";
import { AuthProvider, useAuth } from "@/lib/auth";

function AppRoutes() {
  const { isLoading, isVerified, verify, isVerifying } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-white/30">Загрузка...</div>
      </div>
    );
  }

  if (!isVerified) {
    return <Verify onVerify={verify} isLoading={isVerifying} />;
  }

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/privileges" component={Privileges} />
      <Route path="/events" component={Events} />
      <Route path="/concierge" component={Concierge} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const { tg } = useTelegram();

  useEffect(() => {
    if (tg) {
      tg.ready();
      tg.expand();
      try {
        tg.requestFullscreen();
      } catch (e) {
        console.log("Fullscreen not supported or failed");
      }
      try {
        tg.disableVerticalSwipes();
      } catch (e) {
        console.log("disableVerticalSwipes not supported");
      }
      
      tg.setHeaderColor('#0a0a0a');
      tg.setBackgroundColor('#0a0a0a');
    }
  }, [tg]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <AppRoutes />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
