import { motion } from "framer-motion";
import storySummer from "@assets/generated_images/story_summer_season.png";
import storyPartners from "@assets/generated_images/story_new_partners.png";
import storyConcierge from "@assets/generated_images/story_concierge.png";
import storyIcon from "@assets/generated_images/story_icon_status.png";

interface ContentCard {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

const newsCards: ContentCard[] = [
  {
    id: 1,
    title: "Летний\nсезон",
    subtitle: "Открытие 2026",
    image: storySummer,
  },
  {
    id: 2,
    title: "Новые\nпартнёры",
    subtitle: "12 заведений",
    image: storyPartners,
  },
  {
    id: 3,
    title: "Консьерж\n24/7",
    subtitle: "Обновление",
    image: storyConcierge,
  },
  {
    id: 4,
    title: "ICON\nстатус",
    subtitle: "Новый уровень",
    image: storyIcon,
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
              className="w-[130px] h-[130px] rounded-3xl flex flex-col justify-end relative overflow-hidden cursor-pointer active:scale-95 transition-transform duration-200"
              style={{
                border: "2px solid rgba(45,68,54,0.7)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
              }}
            >
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover rounded-3xl"
              />

              <div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.05) 70%, transparent 100%)",
                }}
              />

              <div className="relative z-10 p-4">
                <h3 className="text-white text-[15px] font-bold leading-[1.15] whitespace-pre-line drop-shadow-lg">
                  {card.title}
                </h3>
                <p className="text-white/50 text-[9px] uppercase tracking-[0.15em] mt-1.5 font-sans drop-shadow-md">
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
