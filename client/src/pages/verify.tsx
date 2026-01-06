import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface VerifyProps {
  onVerify: (code: string) => Promise<void>;
  isLoading: boolean;
}

export default function Verify({ onVerify, isLoading }: VerifyProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!code.trim()) return;
    setError(null);
    try {
      await onVerify(code.trim());
    } catch (err) {
      setError("Неверный код доступа");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full max-w-sm text-center"
      >
        <h1 className="text-3xl font-display text-white mb-2 tracking-wide">Elite Club</h1>
        <p className="text-xs text-white/50 uppercase tracking-[0.2em] mb-12">Лига Ставок</p>
        
        <div className="mb-8">
          <p className="text-sm text-white/70 font-light leading-relaxed mb-8">
            Введите уникальный код для подтверждения вашего членства в клубе.
          </p>
        </div>

        <div className="relative mb-6">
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
        </div>

        {error && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-red-400/80 mb-6"
          >
            {error}
          </motion.p>
        )}

        <button
          onClick={handleSubmit}
          disabled={!code.trim() || isLoading}
          className="group flex items-center justify-center gap-3 mx-auto text-sm text-white/60 hover:text-primary transition-colors disabled:opacity-30"
          data-testid="button-verify"
        >
          <span className="uppercase tracking-[0.15em] font-light">
            {isLoading ? "Проверка..." : "Подтвердить"}
          </span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" strokeWidth={1} />
        </button>

        <p className="text-[10px] text-white/30 mt-16 font-light">
          Код выдаётся лично представителем клуба
        </p>
      </motion.div>
    </div>
  );
}
