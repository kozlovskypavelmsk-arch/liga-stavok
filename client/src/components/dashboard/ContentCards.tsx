import { motion } from "framer-motion";

interface ContentCard {
  id: number;
  title: string;
  subtitle: string;
  cover: string;
}

const newsCards: ContentCard[] = [
  {
    id: 1,
    title: "Летний сезон",
    subtitle: "Открытие сезона 2026",
    cover: "linear-gradient(160deg, #1a3a2a 0%, #2d4436 40%, #1a2f22 70%, #0d1f15 100%)",
  },
  {
    id: 2,
    title: "Новые партнёры",
    subtitle: "12 новых заведений",
    cover: "linear-gradient(200deg, #2a2a2a 0%, #1e3328 35%, #2d4436 65%, #1a2820 100%)",
  },
  {
    id: 3,
    title: "Консьерж 24/7",
    subtitle: "Обновление сервиса",
    cover: "linear-gradient(140deg, #0d1f15 0%, #1a3a2a 50%, #2a3a30 80%, #1a2520 100%)",
  },
  {
    id: 4,
    title: "ICON статус",
    subtitle: "Новый уровень",
    cover: "linear-gradient(180deg, #2d4436 0%, #1a2f22 30%, #0d1a12 70%, #1e3328 100%)",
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
              className="w-36 h-36 rounded-2xl flex flex-col justify-end relative overflow-hidden cursor-pointer active:scale-95 transition-transform duration-200"
              style={{
                background: card.cover,
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.04) 0%, transparent 60%)",
                }}
              />

              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
                }}
              />

              <div
                className="absolute top-0 left-0 right-0 h-[1px] rounded-t-2xl pointer-events-none"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
                }}
              />

              <div className="relative z-10 p-4">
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
