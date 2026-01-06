import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth";

export function StatusCard() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-12">
        <div className="animate-pulse">
          <div className="h-12 w-32 bg-white/5 mb-4 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="w-full flex flex-col items-center justify-center py-12"
    >
      <div className="text-center space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <span className="block text-xs uppercase tracking-[0.3em] text-white/30 mb-2 font-sans font-light">
            Статус подтверждён
          </span>
          <h1 className="text-5xl md:text-6xl font-display font-medium text-white tracking-wide">
            {user?.status || "BLACK"}
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex items-center justify-center gap-2 mt-4"
        >
          <div className="h-1.5 w-1.5 rounded-full bg-primary/40 animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-primary/60 font-medium">
            Доступ активен
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}
