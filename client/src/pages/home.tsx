import { MobileLayout } from "@/components/layout/MobileLayout";
import { StatusCard } from "@/components/dashboard/StatusCard";
import { ContentCards } from "@/components/dashboard/ContentCards";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  return (
    <MobileLayout className="!pb-0">
      
      <div className="flex-1 flex flex-col items-center pt-12">
        <StatusCard />
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1.5 }}
          className="text-center text-sm font-serif italic text-white/40 mt-4 max-w-[200px] leading-relaxed"
        >
          "Тишина — это высшая форма власти."
        </motion.p>

        <ContentCards />
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="fixed bottom-32 left-0 right-0 flex justify-center gap-12"
      >
        <Link href="/concierge" className="text-[10px] uppercase tracking-[0.2em] text-white/50 hover:text-primary transition-colors duration-500">
          Консьерж
        </Link>
        <Link href="/privileges" className="text-[10px] uppercase tracking-[0.2em] text-white/50 hover:text-primary transition-colors duration-500">
          Возможности
        </Link>
      </motion.div>

    </MobileLayout>
  );
}
