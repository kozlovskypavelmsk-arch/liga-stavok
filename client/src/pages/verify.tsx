import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

interface VerifyProps {
  onVerify: (code: string) => Promise<void>;
  isLoading: boolean;
}

function LoadingSpinner() {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center gap-8"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
    >
      <div className="relative w-16 h-16">
        <motion.div
          className="absolute inset-0 border border-primary/30 rounded-full"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-2 border border-primary/50 rounded-full"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.2, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        />
        <motion.div
          className="absolute inset-4 border border-primary rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-2 h-2 bg-primary rounded-full" />
        </motion.div>
      </div>
      <motion.p 
        className="text-sm text-white/50 uppercase tracking-[0.2em]"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        Проверка доступа
      </motion.p>
    </motion.div>
  );
}

function SuccessAnimation({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onAnimationComplete={() => {
        setTimeout(onComplete, 1500);
      }}
    >
      <motion.div 
        className="relative w-20 h-20"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
      >
        <motion.div
          className="absolute inset-0 border-2 border-primary rounded-full"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        />
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.4 }}
        >
          <Check className="w-8 h-8 text-primary" strokeWidth={2} />
        </motion.div>
        <motion.div
          className="absolute inset-0 border border-primary/20 rounded-full"
          initial={{ scale: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-center"
      >
        <p className="text-lg text-primary font-display tracking-wide mb-1">Доступ подтверждён</p>
        <p className="text-xs text-white/40">Добро пожаловать в Elite Club</p>
      </motion.div>
    </motion.div>
  );
}

export default function Verify({ onVerify, isLoading }: VerifyProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleSubmit = async () => {
    if (!code.trim() || isLoading) return;
    setError(null);
    try {
      await onVerify(code.trim());
      setIsSuccess(true);
    } catch (err) {
      setError("Неверный код доступа");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-8">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LoadingSpinner />
          </motion.div>
        ) : isSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SuccessAnimation onComplete={() => {}} />
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-sm text-center"
          >
            <motion.h1 
              className="text-3xl font-display text-white mb-2 tracking-wide"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Elite Club
            </motion.h1>
            <motion.p 
              className="text-xs text-white/50 uppercase tracking-[0.2em] mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Лига Ставок
            </motion.p>
            
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-sm text-white/70 font-light leading-relaxed mb-8">
                Введите уникальный код для подтверждения вашего членства в клубе.
              </p>
            </motion.div>

            <motion.div 
              className="relative mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder="Код доступа"
                className="w-full bg-transparent border-b border-white/20 py-4 text-center text-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 transition-colors font-light tracking-[0.15em] uppercase"
                disabled={isLoading}
                data-testid="input-verification-code"
              />
            </motion.div>

            <AnimatePresence>
              {error && (
                <motion.p 
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-xs text-red-400/80 mb-6"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              onClick={handleSubmit}
              onMouseDown={() => setIsPressed(true)}
              onMouseUp={() => setIsPressed(false)}
              onMouseLeave={() => setIsPressed(false)}
              onTouchStart={() => setIsPressed(true)}
              onTouchEnd={() => setIsPressed(false)}
              disabled={!code.trim() || isLoading}
              className="group flex items-center justify-center gap-3 mx-auto text-sm text-white/60 hover:text-primary transition-colors disabled:opacity-30"
              data-testid="button-verify"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: 1,
                scale: isPressed ? 0.95 : 1,
              }}
              transition={{ 
                opacity: { delay: 0.7 },
                scale: { type: "spring", stiffness: 400, damping: 25 }
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span 
                className="uppercase tracking-[0.15em] font-light"
                animate={{ x: isPressed ? 2 : 0 }}
              >
                Подтвердить
              </motion.span>
              <motion.div
                animate={{ 
                  x: isPressed ? 4 : 0,
                  scale: isPressed ? 1.1 : 1 
                }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" strokeWidth={1} />
              </motion.div>
            </motion.button>

            <motion.p 
              className="text-[10px] text-white/30 mt-16 font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              Код выдаётся лично представителем клуба
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
