import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { type ReactNode } from "react";
import { DetailModal } from "./DetailModal";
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
  modalTitle: string;
  content: ReactNode;
}

const events: EventCard[] = [
  {
    id: 1,
    title: "Закрытый ужин",
    date: "15 марта",
    location: "Москва",
    description: "Гастрономический вечер для участников клуба с шеф-поваром",
    image: imgDinner,
    modalTitle: "Закрытый ужин",
    content: (
      <>
        <p className="text-white/80 font-medium">15 марта 2026 • Москва</p>
        <p>Приглашаем участников Elite Club на эксклюзивный гастрономический ужин в закрытом формате. Вечер пройдёт в одном из лучших ресторанов столицы, имя которого будет раскрыто за 48 часов до события.</p>
        <p className="text-white/80 font-medium">Программа вечера:</p>
        <p>• 19:00 — Приветственный коктейль и аперитив<br/>• 19:30 — Авторский сет из 7 перемен от шеф-повара<br/>• 21:00 — Дегустация редких вин из частной коллекции<br/>• 22:00 — Десертный сет и дижестивы</p>
        <p className="text-white/80 font-medium">Детали:</p>
        <p>• Формат: камерный ужин на 30 персон<br/>• Дресс-код: Smart Casual<br/>• Статус: от GOLD и выше</p>
        <p className="text-primary/80 text-xs uppercase tracking-wider mt-4">Регистрация через консьерж</p>
      </>
    ),
  },
  {
    id: 2,
    title: "Летний бал 2026",
    date: "21 июня",
    location: "Сочи",
    description: "Главное событие сезона — 300 гостей, закрытая локация",
    image: imgBall,
    modalTitle: "Летний бал 2026",
    content: (
      <>
        <p className="text-white/80 font-medium">21 июня 2026 • Сочи</p>
        <p>Главное событие года Elite Club — Летний бал на побережье Чёрного моря. Закрытая локация, 300 гостей, незабываемая атмосфера.</p>
        <p className="text-white/80 font-medium">Программа:</p>
        <p>• 18:00 — Регистрация гостей и welcome-зона<br/>• 19:00 — Торжественное открытие и приветственная речь<br/>• 20:00 — Гала-ужин под открытым небом<br/>• 22:00 — Живое выступление приглашённого артиста<br/>• 23:00 — After-party на пляже до рассвета</p>
        <p className="text-white/80 font-medium">Детали:</p>
        <p>• Дресс-код: White Party<br/>• Трансфер из аэропорта включён<br/>• Размещение в партнёрском отеле 5*<br/>• Статус: от PLATINUM и выше</p>
        <p className="text-primary/80 text-xs uppercase tracking-wider mt-4">Приглашения рассылаются с 1 мая</p>
      </>
    ),
  },
  {
    id: 3,
    title: "VIP покерный турнир",
    date: "10 апреля",
    location: "Москва",
    description: "Эксклюзивный турнир для участников со статусом BLACK и выше",
    image: imgPoker,
    modalTitle: "VIP покерный турнир",
    content: (
      <>
        <p className="text-white/80 font-medium">10 апреля 2026 • Москва</p>
        <p>Ежеквартальный покерный турнир Elite Club в закрытом формате. Только для настоящих ценителей игры.</p>
        <p className="text-white/80 font-medium">Формат:</p>
        <p>• Texas Hold'em, No Limit<br/>• 5 столов по 8 участников<br/>• Профессиональные дилеры<br/>• Призовой фонд от клуба</p>
        <p className="text-white/80 font-medium">Программа:</p>
        <p>• 19:00 — Регистрация и приветственный коктейль<br/>• 20:00 — Начало турнира<br/>• 23:00 — Финальный стол<br/>• 00:00 — Награждение и afterparty</p>
        <p className="text-white/80 font-medium">Детали:</p>
        <p>• Максимум 40 участников<br/>• Статус: от BLACK и выше<br/>• Сигарный лаунж и бар включены</p>
      </>
    ),
  },
  {
    id: 4,
    title: "Премьера в Москве",
    date: "5 мая",
    location: "Кинотеатр «Москва»",
    description: "Закрытый показ и afterparty для членов клуба",
    image: imgPremiere,
    modalTitle: "Закрытая премьера",
    content: (
      <>
        <p className="text-white/80 font-medium">5 мая 2026 • Кинотеатр «Москва»</p>
        <p>Закрытый премьерный показ одного из самых ожидаемых фильмов сезона. Эксклюзивный доступ для участников Elite Club — за неделю до официального релиза.</p>
        <p className="text-white/80 font-medium">Программа:</p>
        <p>• 18:30 — Красная дорожка и фотозона<br/>• 19:00 — Приветственный коктейль в VIP-лаундже<br/>• 19:30 — Премьерный показ в зале Dolby Atmos<br/>• 21:30 — Afterparty на закрытой террасе</p>
        <p className="text-white/80 font-medium">Детали:</p>
        <p>• 2 билета на каждого участника + 1 гость<br/>• Попкорн и напитки премиум-класса включены<br/>• Дресс-код: Casual Elegant<br/>• Статус: от SILVER и выше</p>
      </>
    ),
  },
];

export function EventCards() {
  const [selectedCard, setSelectedCard] = useState<EventCard | null>(null);

  return (
    <>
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
              onClick={() => setSelectedCard(card)}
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

      {selectedCard && (
        <DetailModal
          isOpen={!!selectedCard}
          onClose={() => setSelectedCard(null)}
          image={selectedCard.image}
          title={selectedCard.modalTitle}
        >
          {selectedCard.content}
        </DetailModal>
      )}
    </>
  );
}
