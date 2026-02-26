import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth";

export function StatusCard() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="w-full px-6 py-4">
        <div className="animate-pulse flex items-center justify-between">
          <div className="h-6 w-24 bg-white/5 rounded" />
          <div className="h-4 w-20 bg-white/5 rounded" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full px-6 py-4"
      data-testid="status-bar"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl font-display font-medium text-white tracking-wide">
            {user?.status || "BLACK"}
          </h1>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-sans">
            статус
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex items-center gap-2"
        >
          <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.15em] text-primary font-medium">
            Активен
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}
