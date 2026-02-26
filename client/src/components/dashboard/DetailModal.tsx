import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { type ReactNode } from "react";
import { useLocation } from "wouter";

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  image: string;
  title: string;
  children: ReactNode;
}

export function DetailModal({ isOpen, onClose, image, title, children }: DetailModalProps) {
  const [, navigate] = useLocation();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-background"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="h-full overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="fixed left-4 z-[60] flex items-center gap-2 px-3 py-2 rounded-full bg-black/60 backdrop-blur-sm text-white/80 hover:text-white transition-colors"
              style={{ top: "calc(env(safe-area-inset-top, 0px) + 56px)" }}
              data-testid="button-back-modal"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              <span className="text-xs font-sans">Назад</span>
            </button>

            <div className="relative w-full h-56">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.6) 40%, rgba(10,10,10,0.2) 70%, transparent 100%)",
                }}
              />
            </div>

            <div className="px-6 -mt-8 relative z-10 pb-32">
              <h1 className="text-2xl font-display text-white tracking-wide mb-6">
                {title}
              </h1>
              <div className="space-y-4 text-white/60 text-sm font-sans leading-relaxed">
                {children}
              </div>
            </div>

            <div className="fixed bottom-24 left-6 right-6 z-[60]">
              <button
                onClick={() => {
                  onClose();
                  navigate("/concierge");
                }}
                className="w-full py-4 rounded-2xl flex items-center justify-center gap-3 text-white/80 font-sans text-sm tracking-wide active:scale-[0.98] transition-transform duration-200 backdrop-blur-xl"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 8px 32px rgba(0,0,0,0.3)",
                }}
                data-testid="button-concierge-modal"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                Личный консьерж
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
