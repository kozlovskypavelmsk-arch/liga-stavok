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
    <div className={`group py-8 border-b border-white/[0.05] flex items-start justify-between ${isLocked ? 'opacity-30' : 'opacity-100'}`}>
      <div>
        <h3 className="text-lg font-display text-white mb-2 tracking-wide group-hover:text-primary transition-colors duration-500">
          {label}
        </h3>
        {description && (
          <p className="text-xs text-white/40 font-light tracking-wide max-w-[80%] leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {!isLocked && (
        <ArrowRight className="h-4 w-4 text-white/20 group-hover:text-primary transition-colors duration-500 mt-1" strokeWidth={1} />
      )}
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
      >
        <h1 className="text-2xl font-display text-white mb-12 tracking-wide">Возможности</h1>

        <div className="space-y-2">
          <Capability 
            label="Личная авиация" 
            description="Приоритетный доступ к флоту Gulfstream и Bombardier без ожидания слотов." 
          />
          <Capability 
            label="Закрытые инвестиции" 
            description="Доступ к раундам pre-IPO и закрытым клубом венчурного капитала." 
          />
          <Capability 
            label="Особые поручения" 
            description="Решение нестандартных задач через главу консьерж-службы." 
          />
          <Capability 
            label="Недоступно" 
            isLocked 
          />
           <Capability 
            label="Недоступно" 
            isLocked 
          />
        </div>

        <p className="fixed bottom-32 text-[10px] text-white/20 uppercase tracking-[0.2em] w-full text-center left-0">
          Полный список скрыт
        </p>
      </motion.div>
    </MobileLayout>
  );
}
