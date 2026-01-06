import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { ChevronRight, Star } from "lucide-react";

export function StatusCard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-950 border border-white/5 p-6 shadow-2xl"
    >
      {/* Ambient Glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-[80px] rounded-full" />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Ваш статус</p>
            <h2 className="text-4xl font-display font-bold gold-gradient-text tracking-wider">PLATINUM</h2>
          </div>
          <Star className="text-primary h-8 w-8 fill-primary/20" />
        </div>

        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Прогресс уровня</span>
            <span className="text-foreground">75%</span>
          </div>
          <Progress value={75} className="h-1 bg-white/10" indicatorClassName="bg-gradient-to-r from-primary/50 to-primary" />
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div>
            <p className="text-xs text-muted-foreground">До статуса BLACK</p>
            <p className="text-sm font-medium text-white">Оборот 1.2M ₽</p>
          </div>
          <button className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors">
            Подробнее <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
