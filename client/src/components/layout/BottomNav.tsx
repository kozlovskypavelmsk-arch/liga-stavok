import { Link, useLocation } from "wouter";
import { MessageSquare, Crown, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: User, label: "Доступ" },
    { href: "/privileges", icon: Crown, label: "Возможности" },
    { href: "/events", icon: Calendar, label: "События" },
    { href: "/concierge", icon: MessageSquare, label: "Консьерж" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 pb-safe pt-4 bg-gradient-to-t from-black via-black/90 to-transparent">
      <div className="flex items-center justify-center gap-12 h-16">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <a className="group flex flex-col items-center justify-center w-12 cursor-pointer">
                <item.icon 
                  className={cn(
                    "h-5 w-5 transition-all duration-500",
                    isActive ? "text-primary opacity-100" : "text-white/20 group-hover:text-white/40"
                  )} 
                  strokeWidth={1}
                />
                <span className={cn(
                  "h-0.5 w-0.5 rounded-full mt-2 transition-all duration-500",
                  isActive ? "bg-primary opacity-100" : "bg-transparent opacity-0"
                )} />
              </a>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
