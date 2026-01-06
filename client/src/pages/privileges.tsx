import { MobileLayout } from "@/components/layout/MobileLayout";
import { PrivilegeCard } from "@/components/privileges/PrivilegeCard";
import { Film, Plane, Sparkles, Utensils } from "lucide-react";

export default function Privileges() {
  const categories = ["Все", "Рестораны", "Отели", "Авто", "События"];

  return (
    <MobileLayout>
      <h1 className="text-3xl font-display font-bold text-white mb-2">Привилегии</h1>
      <p className="text-sm text-muted-foreground mb-6">Эксклюзивные предложения для вашего статуса</p>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
        {categories.map((cat, i) => (
          <button 
            key={cat} 
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors border ${
              i === 0 
                ? "bg-primary text-black border-primary font-bold" 
                : "bg-transparent text-white/70 border-white/10 hover:border-white/30 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid gap-4">
        <PrivilegeCard 
          title="White Rabbit Private Dinner" 
          category="Рестораны"
          icon={Utensils}
          status="Platinum Access"
        />
        <PrivilegeCard 
          title="Бизнес-джет Москва — Дубай" 
          category="Авиация"
          icon={Plane}
          status="Black Only"
        />
        <PrivilegeCard 
          title="Barvikha Luxury Spa" 
          category="SPA & Wellness"
          icon={Sparkles}
          status="Gold+"
        />
         <PrivilegeCard 
          title="Кинотеатр «Москва»" 
          category="Кино"
          icon={Film}
          status="Platinum"
        />
      </div>
    </MobileLayout>
  );
}
