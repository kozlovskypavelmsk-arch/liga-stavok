import { MobileLayout } from "@/components/layout/MobileLayout";
import { PrivilegeCard } from "@/components/privileges/PrivilegeCard";
import luxuryRest from "@assets/stock_images/luxury_restaurant_in_fe810855.jpg";
import privateJet from "@assets/stock_images/private_jet_interior_d755ac60.jpg";
import spa from "@assets/stock_images/luxury_spa_dark_inte_c803eb6b.jpg";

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
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              i === 0 
                ? "bg-primary text-black font-bold" 
                : "bg-white/5 text-white/70 hover:bg-white/10"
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
          image={luxuryRest}
          status="Platinum Access"
        />
        <PrivilegeCard 
          title="Бизнес-джет Москва — Дубай" 
          category="Авиация"
          image={privateJet}
          status="Black Only"
        />
        <PrivilegeCard 
          title="Barvikha Luxury Spa" 
          category="SPA & Wellness"
          image={spa}
          status="Gold+"
        />
         <PrivilegeCard 
          title="Кинотеатр «Москва»" 
          category="Кино"
          image="https://images.unsplash.com/photo-1517604931442-71053e6e2306?auto=format&fit=crop&q=80&w=1000"
          status="Platinum"
        />
      </div>
    </MobileLayout>
  );
}
