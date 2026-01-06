import { MobileLayout } from "@/components/layout/MobileLayout";
import { StatusCard } from "@/components/dashboard/StatusCard";
import { PrivilegeCard } from "@/components/privileges/PrivilegeCard";
import { motion } from "framer-motion";
import { Bell, ChevronRight, Gem } from "lucide-react";
import { Link } from "wouter";
import luxuryRest from "@assets/stock_images/luxury_restaurant_in_fe810855.jpg";
import privateJet from "@assets/stock_images/private_jet_interior_d755ac60.jpg";

export default function Home() {
  return (
    <MobileLayout>
      {/* Header */}
      <div className="flex justify-between items-center mb-8 pt-2">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-yellow-200 p-[1px]">
            <div className="h-full w-full rounded-full bg-black flex items-center justify-center">
              <span className="font-display font-bold text-primary text-xs">VP</span>
            </div>
          </div>
          <span className="text-sm font-medium text-white/90">Viktor P.</span>
        </div>
        <button className="relative p-2 text-white/70 hover:text-white">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary animate-pulse" />
        </button>
      </div>

      {/* Main Status */}
      <div className="mb-10">
        <StatusCard />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3 mb-10">
        <button className="p-4 rounded-xl bg-card/50 border border-white/5 flex flex-col items-center gap-2 hover:bg-card/80 transition-colors">
          <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
            <Gem className="h-5 w-5" />
          </div>
          <span className="text-xs text-white/80">Мои бонусы</span>
        </button>
        <button className="p-4 rounded-xl bg-card/50 border border-white/5 flex flex-col items-center gap-2 hover:bg-card/80 transition-colors">
          <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
            <span className="font-display font-bold text-lg">C</span>
          </div>
          <span className="text-xs text-white/80">Консьерж</span>
        </button>
      </div>

      {/* Featured Privileges */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-display font-bold text-lg text-white">Доступные привилегии</h3>
          <Link href="/privileges">
            <a className="text-xs text-primary hover:text-primary/80 flex items-center gap-1">
              Все <ChevronRight className="h-3 w-3" />
            </a>
          </Link>
        </div>
        
        <div className="space-y-4">
          <PrivilegeCard 
            title="White Rabbit Private Dinner" 
            category="Рестораны"
            image={luxuryRest}
            status="Platinum"
          />
          <PrivilegeCard 
            title="Бизнес-джет Москва — Ницца" 
            category="Авиация"
            image={privateJet}
            status="Black"
          />
        </div>
      </div>
    </MobileLayout>
  );
}
