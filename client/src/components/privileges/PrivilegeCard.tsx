import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface PrivilegeCardProps {
  title: string;
  category: string;
  image: string;
  status: string;
  className?: string;
}

export function PrivilegeCard({ title, category, image, status, className }: PrivilegeCardProps) {
  return (
    <motion.div 
      whileTap={{ scale: 0.98 }}
      className={cn("relative group overflow-hidden rounded-xl h-48 w-full", className)}
    >
      <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      
      <div className="absolute top-3 left-3">
        <span className="px-2 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/5 text-[10px] uppercase tracking-wider text-white">
          {category}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[10px] text-primary mb-1 uppercase tracking-widest">{status}</p>
            <h3 className="text-lg font-display font-bold text-white leading-tight">{title}</h3>
          </div>
          <div className="h-8 w-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 group-hover:bg-primary group-hover:text-black transition-colors">
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
