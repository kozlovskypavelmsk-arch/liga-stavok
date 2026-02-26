import { motion } from "framer-motion";

interface ContentCard {
  id: number;
  emoji: string;
  title: string;
  subtitle: string;
}

const newsCards: ContentCard[] = [
  {
    id: 1,
    emoji: "🌴",
    title: "Летний сезон",
    subtitle: "Открытие сезона 2026",
  },
  {
    id: 2,
    emoji: "🤝",
    title: "Новые партнёры",
    subtitle: "12 новых заведений",
  },
  {
    id: 3,
    emoji: "💬",
    title: "Консьерж 24/7",
    subtitle: "Обновление сервиса",
  },
  {
    id: 4,
    emoji: "👑",
    title: "ICON статус",
    subtitle: "Новый уровень",
  },
];

export function ContentCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="w-full mt-2"
    >
      <div className="px-6 mb-3">
        <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-sans">
          Новости
        </span>
      </div>

      <div
        className="flex gap-3 overflow-x-auto pb-4 px-6 snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
      >
        {newsCards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
            className="snap-start shrink-0"
            data-testid={`card-content-${card.id}`}
          >
            <div
              className="w-36 h-36 rounded-2xl flex flex-col justify-between p-4 relative overflow-hidden cursor-pointer active:scale-95 transition-transform duration-200"
              style={{
                background: "linear-gradient(135deg, rgba(45,68,54,0.45) 0%, rgba(30,50,38,0.25) 100%)",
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
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
                }}
              />

              <span className="relative z-10 text-2xl">{card.emoji}</span>

              <div className="relative z-10">
                <h3 className="text-white/90 text-sm font-display tracking-wide leading-tight">
                  {card.title}
                </h3>
                <p className="text-white/30 text-[10px] uppercase tracking-[0.15em] mt-1 font-sans">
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
