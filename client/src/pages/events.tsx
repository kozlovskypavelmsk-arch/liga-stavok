import { MobileLayout } from "@/components/layout/MobileLayout";
import { motion } from "framer-motion";

interface EventProps {
  date: string;
  title: string;
  description: string;
  isPast?: boolean;
  isHighlight?: boolean;
}

function Event({ date, title, description, isPast, isHighlight }: EventProps) {
  return (
    <div className={isPast ? "opacity-40" : "opacity-100"}>
      <span className={`block text-[10px] uppercase tracking-[0.2em] mb-3 ${isHighlight ? 'text-primary' : 'text-white/50'}`}>
        {date}
      </span>
      <h2 className="text-xl font-display text-white mb-2">{title}</h2>
      <p className="text-xs text-white/60 font-light leading-relaxed max-w-[280px]">
        {description}
      </p>
    </div>
  );
}

export default function Events() {
  return (
    <MobileLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="pb-8"
      >
        <h1 className="text-2xl font-display text-white mb-8 tracking-wide">События</h1>

        <div className="mb-10">
          <h2 className="text-[10px] uppercase tracking-[0.25em] text-primary/80 mb-6 font-medium">Большие мероприятия</h2>
          
          <div className="border-l border-white/10 pl-6 space-y-10">
            <Event 
              date="Июнь 2026"
              title="Летний Приём"
              description="Ежегодное летнее мероприятие клуба на 300 гостей. Локация будет сообщена лично."
              isHighlight
            />
            <Event 
              date="Декабрь 2025"
              title="Зимний Бал"
              description="Закрытый новогодний вечер в историческом особняке. 300 приглашённых участников."
              isPast
            />
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-[10px] uppercase tracking-[0.25em] text-primary/80 mb-6 font-medium">VIP-встречи</h2>
          
          <div className="border-l border-white/10 pl-6 space-y-10">
            <Event 
              date="Февраль 15"
              title="Закрытый Совет"
              description="Ежеквартальная встреча ключевых участников клуба. 100 персон."
              isHighlight
            />
            <Event 
              date="Апрель 20"
              title="Весенний Ужин"
              description="Гастрономический вечер с приглашённым шеф-поваром. Ограниченный круг."
              isHighlight
            />
            <Event 
              date="Июнь 10"
              title="Yacht Day"
              description="Закрытое мероприятие на воде. Только для участников статуса Black и выше."
              isHighlight
            />
            <Event 
              date="Декабрь 15"
              title="Щелкунчик"
              description="Королевская ложа. Большой театр. 100 мест."
              isPast
            />
          </div>
        </div>

        <p className="text-[10px] text-white/40 uppercase tracking-[0.15em] text-center mt-8">
          Персональные приглашения отправляются за 14 дней
        </p>

      </motion.div>
    </MobileLayout>
  );
}
