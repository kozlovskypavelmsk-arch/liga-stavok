import { MobileLayout } from "@/components/layout/MobileLayout";
import { EventCard } from "@/components/events/EventCard";
import concert from "@assets/stock_images/classical_music_conc_93ef7035.jpg";

export default function Events() {
  return (
    <MobileLayout>
      <div className="flex items-end justify-between mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-1">Календарь</h1>
          <p className="text-sm text-muted-foreground">Закрытые мероприятия клуба</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-xs uppercase tracking-widest text-primary mb-4 font-bold">Ближайшие события</h3>
          <div className="space-y-4">
            <EventCard 
              title="Закрытый ужин с Акционерами" 
              date="24 Октября" 
              location="Ресторан Сахалин" 
              guests="50 персон"
              image={concert}
              isVip={true}
            />
            <EventCard 
              title="Премьера «Щелкунчик»" 
              date="15 Декабря" 
              location="Большой Театр" 
              guests="VIP Ложа"
              image="https://images.unsplash.com/photo-1503095392237-fa936d9342da?auto=format&fit=crop&q=80&w=1000"
            />
          </div>
        </div>
        
        <div>
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-bold">Прошедшие</h3>
           <div className="opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             <EventCard 
              title="Турнир по покеру" 
              date="10 Сентября" 
              location="Soho Rooms" 
              guests="100 персон"
              image="https://images.unsplash.com/photo-1511193311914-0346f1914839?auto=format&fit=crop&q=80&w=1000"
            />
           </div>
        </div>
      </div>
    </MobileLayout>
  );
}
