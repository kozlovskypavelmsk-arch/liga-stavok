import { motion } from "framer-motion";
import { useState } from "react";
import { type ReactNode } from "react";
import { DetailModal } from "./DetailModal";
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
  modalTitle: string;
  content: ReactNode;
}

const privileges: PrivilegeCard[] = [
  {
    id: 1,
    title: "Рестораны и клубы",
    description: "Приоритетное бронирование и VIP-столы в лучших заведениях города",
    image: imgRestaurants,
    modalTitle: "Рестораны и клубы",
    content: (
      <>
        <p>Участники Elite Club получают привилегированный доступ к лучшим ресторанам и ночным клубам Москвы и Санкт-Петербурга.</p>
        <p className="text-white/80 font-medium">Условия для участников:</p>
        <p>• Приоритетное бронирование — столик в любом ресторане-партнёре в течение 2 часов<br/>• Скидки до 30% на основное меню и напитки<br/>• VIP-столы в ночных клубах без ожидания и депозита<br/>• Закрытые залы для приватных мероприятий<br/>• Персональный менеджер заведения</p>
        <p className="text-white/80 font-medium">Партнёры:</p>
        <p>Более 40 ресторанов и 15 ночных клубов в двух столицах. Полный список доступен в разделе «Возможности».</p>
        <p className="text-primary/80 text-xs uppercase tracking-wider mt-4">Бронирование через консьерж</p>
      </>
    ),
  },
  {
    id: 2,
    title: "Частная авиация",
    description: "Доступ к флоту Gulfstream и вертолётные трансферы по запросу",
    image: imgAviation,
    modalTitle: "Частная авиация",
    content: (
      <>
        <p>Elite Club предоставляет участникам доступ к флоту частных самолётов и вертолётов для деловых и личных перелётов.</p>
        <p className="text-white/80 font-medium">Флот:</p>
        <p>• Gulfstream G650 — дальнемагистральные перелёты<br/>• Bombardier Global 7500 — межконтинентальные рейсы<br/>• Cessna Citation — региональные перелёты<br/>• Bell 429 — вертолётные трансферы по городу</p>
        <p className="text-white/80 font-medium">Условия:</p>
        <p>• Подготовка борта — от 4 часов<br/>• Индивидуальный маршрут — любая точка мира<br/>• Кейтеринг на борту по запросу<br/>• Специальные тарифы для участников BLACK и ICON</p>
        <p className="text-primary/80 text-xs uppercase tracking-wider mt-4">Запрос через консьерж-сервис</p>
      </>
    ),
  },
  {
    id: 3,
    title: "Премиум авто",
    description: "Флот люксовых автомобилей без залога и ожидания",
    image: imgCars,
    modalTitle: "Премиум авто",
    content: (
      <>
        <p>Аренда люксовых автомобилей для участников клуба — без залога, без ожидания, с доставкой в любую точку города.</p>
        <p className="text-white/80 font-medium">Доступные модели:</p>
        <p>• Lamborghini Huracán / Urus<br/>• Bentley Continental GT / Flying Spur<br/>• Mercedes-AMG GT / G63<br/>• Rolls-Royce Ghost / Cullinan<br/>• Porsche 911 Turbo S / Cayenne Turbo</p>
        <p className="text-white/80 font-medium">Условия:</p>
        <p>• Без залога для участников со статусом BLACK+<br/>• Доставка автомобиля за 1 час<br/>• Аренда от 4 часов до 30 дней<br/>• Персональный водитель по запросу<br/>• Страхование включено</p>
      </>
    ),
  },
  {
    id: 4,
    title: "Личный консьерж",
    description: "Персональный ассистент 24/7 для решения любых задач",
    image: imgConcierge,
    modalTitle: "Личный консьерж",
    content: (
      <>
        <p>Ваш персональный ассистент готов решить любую задачу — от бронирования ресторана до организации путешествия мечты.</p>
        <p className="text-white/80 font-medium">Возможности:</p>
        <p>• Бронирование ресторанов, отелей и авиабилетов<br/>• Организация мероприятий и праздников<br/>• Подбор и покупка подарков<br/>• Медицинский ассистанс и запись к специалистам<br/>• Юридическая поддержка<br/>• Решение бытовых вопросов</p>
        <p className="text-white/80 font-medium">Как связаться:</p>
        <p>• Встроенный чат в приложении<br/>• Выделенная телефонная линия<br/>• Telegram-бот</p>
        <p className="text-primary/80 text-xs uppercase tracking-wider mt-4">Доступно 24/7 без выходных</p>
      </>
    ),
  },
  {
    id: 5,
    title: "Закрытые события",
    description: "Эксклюзивные мероприятия и VIP-встречи для участников клуба",
    image: imgEvents,
    modalTitle: "Закрытые события",
    content: (
      <>
        <p>Elite Club регулярно проводит закрытые мероприятия для участников — от камерных ужинов до масштабных вечеринок.</p>
        <p className="text-white/80 font-medium">Форматы событий:</p>
        <p>• Большие мероприятия — 2 раза в год, до 300 гостей, уникальные локации<br/>• VIP-встречи — раз в 2 месяца, до 100 участников<br/>• Бизнес-нетворкинг — ежемесячные деловые завтраки<br/>• Спортивные события — покерные турниры, гольф, регаты<br/>• Культурные вечера — закрытые показы, премьеры, выставки</p>
        <p>Все мероприятия анонсируются в разделе «Афиша». Регистрация через консьерж-сервис.</p>
      </>
    ),
  },
];

export function PrivilegeCards() {
  const [selectedCard, setSelectedCard] = useState<PrivilegeCard | null>(null);

  return (
    <>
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
              onClick={() => setSelectedCard(card)}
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
