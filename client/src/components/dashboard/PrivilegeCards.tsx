import { motion } from "framer-motion";
import imgRestaurants from "@assets/generated_images/privilege_restaurants.png";
import imgAviation from "@assets/generated_images/privilege_aviation.png";
import imgCars from "@assets/generated_images/privilege_cars.png";
import imgConcierge from "@assets/generated_images/privilege_concierge.png";
import imgEvents from "@assets/generated_images/privilege_events.png";

interface PrivilegeCard {
  id: number;
  title: string;
  description: string;
  image: string;
}

const privileges: PrivilegeCard[] = [
  {
    id: 1,
    title: "Рестораны и клубы",
    description: "Приоритетное бронирование и VIP-столы в лучших заведениях города",
    image: imgRestaurants,
  },
  {
    id: 2,
    title: "Частная авиация",
    description: "Доступ к флоту Gulfstream и вертолётные трансферы по запросу",
    image: imgAviation,
  },
  {
    id: 3,
    title: "Премиум авто",
    description: "Флот люксовых автомобилей без залога и ожидания",
    image: imgCars,
  },
  {
    id: 4,
    title: "Личный консьерж",
    description: "Персональный ассистент 24/7 для решения любых задач",
    image: imgConcierge,
  },
  {
    id: 5,
    title: "Закрытые события",
    description: "Эксклюзивные мероприятия и VIP-встречи для участников клуба",
    image: imgEvents,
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
              className="w-[75vw] h-40 rounded-2xl flex flex-col justify-end relative overflow-hidden cursor-pointer active:scale-[0.98] transition-transform duration-200"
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
                  background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.1) 70%, transparent 100%)",
                }}
              />

              <div className="relative z-10 p-5">
                <h3 className="text-white text-base font-display tracking-wide leading-tight drop-shadow-lg">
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
