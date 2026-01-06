import { MobileLayout } from "@/components/layout/MobileLayout";
import { StatusCard } from "@/components/dashboard/StatusCard";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  return (
    <MobileLayout className="justify-center !pb-0">
      
      {/* Central Status Block */}
      <div className="flex-1 flex flex-col justify-center items-center -mt-20">
        <StatusCard />
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1.5 }}
          className="text-center text-sm font-serif italic text-white/40 mt-8 max-w-[200px] leading-relaxed"
        >
          "Тишина — это высшая форма власти."
        </motion.p>
      </div>

      {/* Bottom Minimal Actions */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="fixed bottom-32 left-0 right-0 flex justify-center gap-12"
      >
        <Link href="/concierge">
          <a className="text-[10px] uppercase tracking-[0.2em] text-white/30 hover:text-primary transition-colors duration-500">
            Консьерж
          </a>
        </Link>
        <Link href="/privileges">
          <a className="text-[10px] uppercase tracking-[0.2em] text-white/30 hover:text-primary transition-colors duration-500">
            Возможности
          </a>
        </Link>
      </motion.div>

    </MobileLayout>
  );
}
