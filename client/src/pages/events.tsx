import { MobileLayout } from "@/components/layout/MobileLayout";
import { motion } from "framer-motion";

export default function Events() {
  return (
    <MobileLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-2xl font-display text-white mb-12 tracking-wide">События</h1>

        <div className="border-l border-white/10 pl-8 space-y-16 py-8">
          <div>
            <span className="block text-[10px] text-primary/60 uppercase tracking-[0.2em] mb-4">Октябрь 24</span>
            <h2 className="text-xl font-display text-white mb-2">Закрытый Совет</h2>
            <p className="text-xs text-white/40 font-light leading-relaxed max-w-[200px]">
              Ежегодная встреча участников клуба. Место будет сообщено лично.
            </p>
          </div>

          <div className="opacity-30">
            <span className="block text-[10px] text-white/30 uppercase tracking-[0.2em] mb-4">Декабрь 15</span>
            <h2 className="text-xl font-display text-white mb-2">Щелкунчик</h2>
            <p className="text-xs text-white/40 font-light leading-relaxed">
              Королевская ложа. Большой театр.
            </p>
          </div>
        </div>

      </motion.div>
    </MobileLayout>
  );
}
