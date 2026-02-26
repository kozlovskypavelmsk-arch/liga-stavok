import { motion } from "framer-motion";
import { Utensils, Plane, HeadphonesIcon, CalendarDays, Car } from "lucide-react";
import { type ReactNode } from "react";

interface PrivilegeCard {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
}

const privileges: PrivilegeCard[] = [
  {
    id: 1,
    title: "Рестораны и клубы",
    description: "Приоритетное бронирование и VIP-столы в лучших заведениях города",
    icon: <Utensils className="h-5 w-5" strokeWidth={1.2} />,
  },
  {
    id: 2,
    title: "Частная авиация",
    description: "Доступ к флоту Gulfstream и вертолётные трансферы по запросу",
    icon: <Plane className="h-5 w-5" strokeWidth={1.2} />,
  },
  {
    id: 3,
    title: "Премиум авто",
    description: "Флот люксовых автомобилей без залога и ожидания",
    icon: <Car className="h-5 w-5" strokeWidth={1.2} />,
  },
  {
    id: 4,
    title: "Личный консьерж",
    description: "Персональный ассистент 24/7 для решения любых задач",
    icon: <HeadphonesIcon className="h-5 w-5" strokeWidth={1.2} />,
  },
  {
    id: 5,
    title: "Закрытые события",
    description: "Эксклюзивные мероприятия и VIP-встречи для участников клуба",
    icon: <CalendarDays className="h-5 w-5" strokeWidth={1.2} />,
  },
];

export function PrivilegeCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="w-full mt-6"
    >
      <div className="px-6 mb-3">
        <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-sans">
          Привилегии
        </span>
      </div>

      <div
        className="flex gap-3 overflow-x-auto pb-4 px-6 snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
      >
        {privileges.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
            className="snap-start shrink-0"
            data-testid={`card-privilege-${card.id}`}
          >
            <div
              className="w-[75vw] h-40 rounded-2xl flex flex-col justify-between p-5 relative overflow-hidden cursor-pointer active:scale-[0.98] transition-transform duration-200"
              style={{
                background: "linear-gradient(135deg, rgba(45,68,54,0.5) 0%, rgba(30,50,38,0.28) 100%)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(45,68,54,0.3)",
                boxShadow: "inset 0 1px 1px rgba(255,255,255,0.08), inset 0 -1px 1px rgba(0,0,0,0.1), 0 8px 32px rgba(0,0,0,0.2)",
              }}
            >
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, rgba(45,68,54,0.2) 0%, transparent 50%, rgba(255,255,255,0.03) 100%)",
                }}
              />

              <div
                className="absolute top-0 left-0 right-0 h-[1px] rounded-t-2xl pointer-events-none"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                }}
              />

              <div className="relative z-10 text-white/40">
                {card.icon}
              </div>

              <div className="relative z-10">
                <h3 className="text-white/90 text-base font-display tracking-wide leading-tight">
                  {card.title}
                </h3>
                <p className="text-white/35 text-xs mt-1.5 font-sans leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
