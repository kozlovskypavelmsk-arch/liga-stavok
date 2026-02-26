import { motion } from "framer-motion";
import { useState } from "react";

interface ContentCard {
  id: number;
  title: string;
  subtitle: string;
  image?: string;
  gradient: string;
}

const defaultCards: ContentCard[] = [
  {
    id: 1,
    title: "Рестораны",
    subtitle: "Закрытые столы",
    gradient: "from-[#2d4436]/80 to-[#1a2b20]/90",
  },
  {
    id: 2,
    title: "Клубы",
    subtitle: "VIP доступ",
    gradient: "from-[#2a3a2e]/80 to-[#1c2420]/90",
  },
  {
    id: 3,
    title: "Отели",
    subtitle: "Премиум размещение",
    gradient: "from-[#2d3a34]/80 to-[#1a2420]/90",
  },
  {
    id: 4,
    title: "Авиация",
    subtitle: "Частные рейсы",
    gradient: "from-[#283832]/80 to-[#1a2820]/90",
  },
];

export function ContentCards() {
  const [cards] = useState<ContentCard[]>(defaultCards);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="w-full mt-2"
    >
      <div
        className="flex gap-3 overflow-x-auto pb-4 px-6 scrollbar-hide snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
      >
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
            className="snap-start shrink-0"
            data-testid={`card-content-${card.id}`}
          >
            <div
              className={`w-36 h-36 rounded-2xl bg-gradient-to-br ${card.gradient} border border-white/[0.06] backdrop-blur-sm flex flex-col justify-end p-4 relative overflow-hidden cursor-pointer active:scale-95 transition-transform duration-200`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

              {card.image && (
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-30 rounded-2xl"
                />
              )}

              <div className="relative z-10">
                <h3 className="text-white text-sm font-display tracking-wide leading-tight">
                  {card.title}
                </h3>
                <p className="text-white/40 text-[10px] uppercase tracking-[0.15em] mt-1 font-sans">
                  {card.subtitle}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
