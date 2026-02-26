import { motion } from "framer-motion";
import { useState } from "react";
import { DetailModal } from "./DetailModal";
import storySummer from "@assets/generated_images/story_summer_season.png";
import storyPartners from "@assets/generated_images/story_new_partners.png";
import storyConcierge from "@assets/generated_images/story_concierge.png";
import storyIcon from "@assets/generated_images/story_icon_status.png";
import { type ReactNode } from "react";

interface ContentCard {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  modalTitle: string;
  content: ReactNode;
}

const newsCards: ContentCard[] = [
  {
    id: 1,
    title: "Летний\nсезон",
    subtitle: "Открытие 2026",
    image: storySummer,
    modalTitle: "Летний сезон 2026",
    content: (
      <>
        <p>Открытие летнего сезона Elite Club состоится 21 июня в Сочи. Это главное событие года, объединяющее 300 участников клуба в эксклюзивной локации на берегу Чёрного моря.</p>
        <p>В программе вечера: гастрономический ужин от шеф-повара с мишленовскими звёздами, живая музыка, приватная вечеринка и незабываемые моменты в кругу единомышленников.</p>
        <p>Дресс-код: White Party. Приглашения уже начали рассылаться участникам со статусом PLATINUM и выше.</p>
        <p className="text-primary/80 text-xs uppercase tracking-wider mt-4">Регистрация через консьерж-сервис</p>
      </>
    ),
  },
  {
    id: 2,
    title: "Новые\nпартнёры",
    subtitle: "12 заведений",
    image: storyPartners,
    modalTitle: "Новые партнёры клуба",
    content: (
      <>
        <p>В феврале 2026 года сеть партнёров Elite Club расширилась на 12 новых заведений в Москве и Санкт-Петербурге.</p>
        <p className="text-white/80 font-medium">Рестораны:</p>
        <p>• Savva — авторская русская кухня, Москва<br/>• Beluga — средиземноморская кухня, Москва<br/>• Regent — изысканная европейская кухня, Санкт-Петербург<br/>• Sartoria Lamberti — итальянская кухня, Москва</p>
        <p className="text-white/80 font-medium">Клубы и бары:</p>
        <p>• Mutabor — электронная музыка, Москва<br/>• Bar Noor — коктейльный бар, Москва<br/>• Марсель — закрытый клуб, Санкт-Петербург</p>
        <p>Для всех партнёров действуют специальные условия для участников клуба: приоритетное бронирование, скидки до 30% и персональное обслуживание.</p>
      </>
    ),
  },
  {
    id: 3,
    title: "Консьерж\n24/7",
    subtitle: "Обновление",
    image: storyConcierge,
    modalTitle: "Консьерж-сервис 24/7",
    content: (
      <>
        <p>Мы обновили наш консьерж-сервис. Теперь персональный ассистент доступен 24 часа в сутки, 7 дней в неделю, без выходных и праздников.</p>
        <p className="text-white/80 font-medium">Что нового:</p>
        <p>• Мгновенный отклик — среднее время ответа сокращено до 2 минут<br/>• Расширенная команда — 15 профессиональных ассистентов<br/>• Новые возможности — бронирование частных самолётов, яхт и вилл<br/>• Персональный подход — каждый участник закреплён за своим менеджером</p>
        <p>Свяжитесь с консьержем через встроенный чат приложения или по выделенной горячей линии.</p>
        <p className="text-primary/80 text-xs uppercase tracking-wider mt-4">Доступно для всех статусов</p>
      </>
    ),
  },
  {
    id: 4,
    title: "ICON\nстатус",
    subtitle: "Новый уровень",
    image: storyIcon,
    modalTitle: "ICON — новый уровень доступа",
    content: (
      <>
        <p>Представляем высший уровень членства в Elite Club — статус ICON. Это приглашение для тех, кто определяет правила.</p>
        <p className="text-white/80 font-medium">Эксклюзивные привилегии ICON:</p>
        <p>• Персональный управляющий — выделенный менеджер для решения любых задач<br/>• Безлимитный доступ к частной авиации — рейсы по всему миру<br/>• Закрытые мероприятия — встречи в формате до 20 человек<br/>• Индивидуальные подарки — персонализированные презенты к праздникам<br/>• Приоритет во всём — первоочередной доступ ко всем сервисам клуба</p>
        <p>Статус ICON присваивается по личному приглашению и недоступен для самостоятельной активации.</p>
      </>
    ),
  },
];

export function ContentCards() {
  const [selectedCard, setSelectedCard] = useState<ContentCard | null>(null);

  return (
    <>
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
              onClick={() => setSelectedCard(card)}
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
