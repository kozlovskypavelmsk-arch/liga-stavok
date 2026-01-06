import { MobileLayout } from "@/components/layout/MobileLayout";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CapabilityProps {
  label: string;
  description?: string;
  isLocked?: boolean;
}

function Capability({ label, description, isLocked }: CapabilityProps) {
  return (
    <div className={`group py-6 border-b border-white/[0.05] flex items-start justify-between ${isLocked ? 'opacity-30' : 'opacity-100'}`}>
      <div>
        <h3 className="text-base font-display text-white mb-1 tracking-wide group-hover:text-primary transition-colors duration-500">
          {label}
        </h3>
        {description && (
          <p className="text-xs text-white/60 font-light tracking-wide max-w-[85%] leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {!isLocked && (
        <ArrowRight className="h-4 w-4 text-white/40 group-hover:text-primary transition-colors duration-500 mt-1 flex-shrink-0" strokeWidth={1} />
      )}
    </div>
  );
}

interface CategoryProps {
  title: string;
  children: React.ReactNode;
}

function Category({ title, children }: CategoryProps) {
  return (
    <div className="mb-10">
      <h2 className="text-[10px] uppercase tracking-[0.25em] text-primary/80 mb-4 font-medium">{title}</h2>
      <div>{children}</div>
    </div>
  );
}

export default function Privileges() {
  return (
    <MobileLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="pb-8"
      >
        <h1 className="text-2xl font-display text-white mb-8 tracking-wide">Возможности</h1>

        <Category title="Скидки и приоритетные резервы">
          <Capability 
            label="Рестораны" 
            description="Приоритетное бронирование и специальные условия в лучших заведениях города." 
          />
          <Capability 
            label="Ночные клубы" 
            description="VIP-столы и приоритетный вход без ожидания." 
          />
          <Capability 
            label="Премиальные стриптиз-бары" 
            description="Эксклюзивные условия в закрытых заведениях." 
          />
          <Capability 
            label="Банные и SPA комплексы" 
            description="Приватные сеансы и специальные предложения." 
          />
          <Capability 
            label="Гостиницы 5* и Boutique отели" 
            description="Лучшие номера и персональные условия размещения." 
          />
          <Capability 
            label="Премиальные фитнес-клубы" 
            description="Доступ в закрытые клубы с персональным тренером." 
          />
          <Capability 
            label="Аренда премиальных автомобилей" 
            description="Флот люксовых автомобилей без залога и ожидания." 
          />
          <Capability 
            label="Частная авиация" 
            description="Приоритетный доступ к флоту Gulfstream и Bombardier." 
          />
          <Capability 
            label="Воздушное такси" 
            description="Вертолётные трансферы по городу и за его пределами." 
          />
          <Capability 
            label="Кинотеатр «Москва»" 
            description="Премиальные залы и закрытые показы." 
          />
        </Category>

        <Category title="Консьерж-сервис">
          <Capability 
            label="Премиальная техподдержка" 
            description="Персональные операторы с доступом 24/7." 
          />
          <Capability 
            label="Личный ассистент" 
            description="Персональный помощник для решения любых задач." 
          />
          <Capability 
            label="Поздравления" 
            description="Адресные поздравления с индивидуальным подходом." 
          />
        </Category>

        <Category title="Ивент-сопровождение">
          <Capability 
            label="Большие мероприятия" 
            description="Два раза в год — летний и зимний сезон, 300 гостей." 
          />
          <Capability 
            label="VIP-встречи" 
            description="Раз в два месяца, эксклюзивный круг из 100 участников." 
          />
        </Category>

      </motion.div>
    </MobileLayout>
  );
}
