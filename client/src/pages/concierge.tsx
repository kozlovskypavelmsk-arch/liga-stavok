import { MobileLayout } from "@/components/layout/MobileLayout";
import { Send } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMessages, sendMessage } from "@/lib/api";
import type { Message } from "@shared/schema";

export default function Concierge() {
  const { user, isLoading: authLoading } = useAuth();
  const [inputValue, setInputValue] = useState("");
  const queryClient = useQueryClient();

  const { data: messages = [], isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["messages", user?.id],
    queryFn: () => getMessages(user!.id),
    enabled: !!user,
  });

  const sendMutation = useMutation({
    mutationFn: (text: string) => sendMessage({
      userId: user!.id,
      text,
      sender: "user",
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages", user?.id] });
      setInputValue("");
    },
  });

  const handleSend = () => {
    if (!inputValue.trim() || !user) return;
    sendMutation.mutate(inputValue);
  };

  if (authLoading || messagesLoading) {
    return (
      <MobileLayout className="!pb-0 !px-0" hideNav={false}>
        <div className="flex items-center justify-center h-full">
          <div className="animate-pulse text-white/40">Загрузка...</div>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout className="!pb-0 !px-0" hideNav={false}>
      <div className="px-6 mb-6 mt-2">
        <h2 className="font-display text-2xl text-white tracking-wide">Консьерж</h2>
        <div className="flex items-center gap-2 mt-1">
          <span className="h-1 w-1 rounded-full bg-primary animate-pulse" />
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">Канал связи защищён</p>
        </div>
      </div>

      {messages.length === 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="px-6 mb-8"
        >
          <div className="border border-white/[0.08] p-6">
            <h3 className="text-sm font-display text-white mb-3">Ваш личный ассистент</h3>
            <p className="text-xs text-white/60 font-light leading-relaxed mb-4">
              Персональный консьерж решает любые задачи: бронирование, организация мероприятий, 
              срочные запросы, особые поручения. Доступ 24/7.
            </p>
            <div className="space-y-2 text-[11px] text-white/50">
              <div className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-primary/60" />
                <span>Приоритетные резервы и бронирования</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-primary/60" />
                <span>Организация любых мероприятий</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-primary/60" />
                <span>Решение нестандартных задач</span>
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-white/40 mt-6 font-light">
            Напишите ваш запрос ниже
          </p>
        </motion.div>
      )}

      <div className="flex-1 overflow-y-auto space-y-6 px-6 scrollbar-hide pb-32">
        {messages.length > 0 && messages.map((msg, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            key={msg.id} 
            className={cn(
              "max-w-[85%] text-sm font-light leading-relaxed tracking-wide",
              msg.sender === "user" 
                ? "ml-auto text-right text-white/90" 
                : "mr-auto text-left text-primary"
            )}
          >
            <p>{msg.text}</p>
          </motion.div>
        ))}
      </div>

      <div className="fixed bottom-24 left-6 right-6">
        <div className="relative group">
          <input 
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Распоряжение..." 
            className="w-full bg-white/[0.03] border-b border-white/15 py-4 pl-0 pr-12 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-primary/40 transition-colors font-light tracking-wide rounded-none"
            disabled={sendMutation.isPending}
            data-testid="input-message"
          />
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim() || sendMutation.isPending}
            className="absolute right-0 top-3 text-white/50 hover:text-primary transition-colors disabled:opacity-30"
            data-testid="button-send"
          >
            <Send className="h-4 w-4" strokeWidth={1} />
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
