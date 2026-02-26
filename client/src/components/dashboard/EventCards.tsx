import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";

interface EventCard {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  cover: string;
}

const events: EventCard[] = [
  {
    id: 1,
    title: "Закрытый ужин",
    date: "15 марта",
    location: "Москва",
    description: "Гастрономический вечер для участников клуба с шеф-поваром",
    cover: "linear-gradient(135deg, #1a3a2a 0%, #2d4436 50%, #1a2f22 100%)",
  },
  {
    id: 2,
    title: "Летний бал 2026",
    date: "21 июня",
    location: "Сочи",
    description: "Главное событие сезона — 300 гостей, закрытая локация",
    cover: "linear-gradient(135deg, #0d1f15 0%, #1e3328 40%, #2d4436 100%)",
  },
  {
    id: 3,
    title: "VIP покерный турнир",
    date: "10 апреля",
    location: "Москва",
    description: "Эксклюзивный турнир для участников со статусом BLACK и выше",
    cover: "linear-gradient(135deg, #2a2a2a 0%, #1a3a2a 50%, #0d1f15 100%)",
  },
  {
    id: 4,
    title: "Премьера в Москве",
    date: "5 мая",
    location: "Кинотеатр «Москва»",
    description: "Закрытый показ и afterparty для членов клуба",
    cover: "linear-gradient(135deg, #1e3328 0%, #2d4436 40%, #1a2820 100%)",
  },
];

export function EventCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.8 }}
      className="w-full mt-6"
    >
      <div className="px-6 mb-3">
        <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-sans">
          Афиша
        </span>
      </div>

      <div
        className="flex gap-3 overflow-x-auto pb-4 px-6 snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
      >
        {events.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.6 + index * 0.1, duration: 0.5 }}
            className="snap-start shrink-0"
            data-testid={`card-event-${card.id}`}
          >
            <div
              className="w-[75vw] h-44 rounded-2xl flex flex-col justify-between p-5 relative overflow-hidden cursor-pointer active:scale-[0.98] transition-transform duration-200"
              style={{
                background: card.cover,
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

              <div className="relative z-10 flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-white/35">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.2} />
                  <span className="text-[11px] font-sans">{card.date}</span>
                </div>
                <div className="flex items-center gap-1.5 text-white/35">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.2} />
                  <span className="text-[11px] font-sans">{card.location}</span>
                </div>
              </div>

              <div className="relative z-10">
                <h3 className="text-white/90 text-lg font-display tracking-wide leading-tight">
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
