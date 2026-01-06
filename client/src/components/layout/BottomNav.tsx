import { Link, useLocation } from "wouter";
import { Home, Crown, MessageSquare, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Главная" },
    { href: "/privileges", icon: Crown, label: "Привилегии" },
    { href: "/concierge", icon: MessageSquare, label: "Консьерж" },
    { href: "/events", icon: Calendar, label: "События" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/5 bg-background/80 backdrop-blur-lg pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <a className={cn(
                "flex flex-col items-center justify-center space-y-1 w-16 transition-all duration-300",
                isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-foreground"
              )}>
                <item.icon 
                  className={cn(
                    "h-6 w-6 transition-all duration-300",
                    isActive && "drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]"
                  )} 
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
                <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
              </a>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
