import { MobileLayout } from "@/components/layout/MobileLayout";
import { StatusCard } from "@/components/dashboard/StatusCard";
import { ContentCards } from "@/components/dashboard/ContentCards";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  return (
    <MobileLayout className="!pb-0 !pt-12">

      <StatusCard />

      <ContentCards />

      <div className="flex-1" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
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
