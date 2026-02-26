import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";
import imgDinner from "@assets/generated_images/event_dinner.png";
import imgBall from "@assets/generated_images/event_summer_ball.png";
import imgPoker from "@assets/generated_images/event_poker.png";
import imgPremiere from "@assets/generated_images/event_premiere.png";

interface EventCard {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
}

const events: EventCard[] = [
  {
    id: 1,
    title: "Закрытый ужин",
    date: "15 марта",
    location: "Москва",
    description: "Гастрономический вечер для участников клуба с шеф-поваром",
    image: imgDinner,
  },
  {
    id: 2,
    title: "Летний бал 2026",
    date: "21 июня",
    location: "Сочи",
    description: "Главное событие сезона — 300 гостей, закрытая локация",
    image: imgBall,
  },
  {
    id: 3,
    title: "VIP покерный турнир",
    date: "10 апреля",
    location: "Москва",
    description: "Эксклюзивный турнир для участников со статусом BLACK и выше",
    image: imgPoker,
  },
  {
    id: 4,
    title: "Премьера в Москве",
    date: "5 мая",
    location: "Кинотеатр «Москва»",
    description: "Закрытый показ и afterparty для членов клуба",
    image: imgPremiere,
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
              className="w-[75vw] h-44 rounded-2xl flex flex-col justify-between relative overflow-hidden cursor-pointer active:scale-[0.98] transition-transform duration-200"
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover rounded-2xl"
              />

              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.1) 70%, transparent 100%)",
                }}
              />

              <div className="relative z-10 flex items-center gap-4 p-5 pb-0">
                <div className="flex items-center gap-1.5 text-white/50">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.2} />
                  <span className="text-[11px] font-sans drop-shadow-md">{card.date}</span>
                </div>
                <div className="flex items-center gap-1.5 text-white/50">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.2} />
                  <span className="text-[11px] font-sans drop-shadow-md">{card.location}</span>
                </div>
              </div>

              <div className="relative z-10 p-5 pt-0">
                <h3 className="text-white text-lg font-display tracking-wide leading-tight drop-shadow-lg">
                  {card.title}
                </h3>
                <p className="text-white/50 text-xs mt-1.5 font-sans leading-relaxed drop-shadow-md">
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
