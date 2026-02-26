import { motion } from "framer-motion";
import { type ReactNode } from "react";

function ClinkingGlasses() {
  return (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 8L12 24L18 28L20 36" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 8L36 24L30 28L28 36" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 24C12 24 15 26 18 28" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M36 24C36 24 33 26 30 28" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="14" cy="10" rx="4" ry="2" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      <ellipse cx="34" cy="10" rx="4" ry="2" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      <path d="M20 36H28" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="24" cy="18" r="2" fill="rgba(255,255,255,0.15)" />
      <path d="M22 16L26 20" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
      <path d="M26 16L22 20" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
    </svg>
  );
}

interface ContentCard {
  id: number;
  title: string;
  subtitle: string;
  cover: string;
  icon?: ReactNode;
}

const newsCards: ContentCard[] = [
  {
    id: 1,
    title: "Летний\nсезон",
    subtitle: "Открытие 2026",
    cover: "linear-gradient(160deg, #1a3a2a 0%, #2d4436 40%, #1a2f22 70%, #0d1f15 100%)",
    icon: <ClinkingGlasses />,
  },
  {
    id: 2,
    title: "Новые\nпартнёры",
    subtitle: "12 заведений",
    cover: "linear-gradient(200deg, #2a2a2a 0%, #1e3328 35%, #2d4436 65%, #1a2820 100%)",
  },
  {
    id: 3,
    title: "Консьерж\n24/7",
    subtitle: "Обновление",
    cover: "linear-gradient(140deg, #0d1f15 0%, #1a3a2a 50%, #2a3a30 80%, #1a2520 100%)",
  },
  {
    id: 4,
    title: "ICON\nстатус",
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
              className="w-[130px] h-[130px] rounded-3xl flex flex-col justify-between relative overflow-hidden cursor-pointer active:scale-95 transition-transform duration-200"
              style={{
                background: card.cover,
                border: "2px solid rgba(45,68,54,0.7)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
              }}
            >
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.06) 0%, transparent 50%)",
                }}
              />

              <div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.05) 60%, transparent 100%)",
                }}
              />

              <div className="relative z-10 p-4 pb-0">
                <h3 className="text-white text-[15px] font-bold leading-[1.15] whitespace-pre-line">
                  {card.title}
                </h3>
                <p className="text-white/40 text-[9px] uppercase tracking-[0.15em] mt-1.5 font-sans">
                  {card.subtitle}
                </p>
              </div>

              {card.icon && (
                <div className="relative z-10 flex justify-end p-3 pt-0">
                  {card.icon}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
