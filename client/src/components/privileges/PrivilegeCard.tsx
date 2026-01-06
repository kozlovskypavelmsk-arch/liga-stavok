import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight, LucideIcon } from "lucide-react";

interface PrivilegeCardProps {
  title: string;
  category: string;
  icon: LucideIcon;
  status: string;
  className?: string;
}

export function PrivilegeCard({ title, category, icon: Icon, status, className }: PrivilegeCardProps) {
  return (
    <motion.div 
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative group overflow-hidden rounded-xl h-40 w-full bg-card/40 backdrop-blur-md border border-white/5 hover:border-primary/30 transition-all duration-300",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <Icon className="w-32 h-32 text-primary" strokeWidth={1} />
      </div>

      <div className="relative h-full flex flex-col justify-between p-5">
        <div className="flex justify-between items-start">
          <span className="px-2 py-1 rounded-md bg-white/5 border border-white/5 text-[10px] uppercase tracking-wider text-primary/80 font-medium">
            {category}
          </span>
          <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 group-hover:text-primary transition-colors">
            <Icon className="h-4 w-4" />
          </div>
        </div>

        <div className="flex justify-between items-end">
          <div>
            <p className="text-[10px] text-muted-foreground mb-1 uppercase tracking-widest">{status}</p>
            <h3 className="text-lg font-display font-bold text-white leading-tight group-hover:text-primary/90 transition-colors pr-8">
              {title}
            </h3>
          </div>
          <div className="h-8 w-8 rounded-full flex items-center justify-center bg-transparent border border-white/10 group-hover:border-primary group-hover:text-primary transition-all">
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
