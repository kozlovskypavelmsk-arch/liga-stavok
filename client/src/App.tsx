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
import { useEffect } from "react";
import { useTelegram } from "@/lib/telegram";
import { AuthProvider } from "@/lib/auth";

function Router() {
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
      
      // Set colors to match the dark luxury theme
      // bg-background is hsl(0 0% 4%) -> #0a0a0a
      tg.setHeaderColor('#0a0a0a');
      tg.setBackgroundColor('#0a0a0a');
    }
  }, [tg]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
