import { MobileLayout } from "@/components/layout/MobileLayout";
import { Send, User } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Concierge() {
  const [messages] = useState([
    { id: 1, text: "Добрый вечер, Виктор. Ваша бронь в 'Semifreddo' подтверждена на 20:00.", sender: "agent", time: "18:30" },
    { id: 2, text: "Благодарю, Александр. Подготовьте трансфер к этому времени.", sender: "user", time: "18:35" },
    { id: 3, text: "Принято. Maybach S-Class (о001оо) будет ожидать вас у офиса в 19:30.", sender: "agent", time: "18:36" },
  ]);

  return (
    <MobileLayout className="h-screen flex flex-col !pb-0" hideNav={true}>
      <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
        <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50">
          <User className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="font-display font-bold text-white">Александр</h2>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-muted-foreground">Personal Concierge</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 mb-20 scrollbar-hide px-2">
        <div className="text-center text-[10px] text-muted-foreground uppercase tracking-widest my-4">Сегодня</div>
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={cn(
              "max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed",
              msg.sender === "user" 
                ? "bg-primary/10 border border-primary/20 text-white ml-auto rounded-tr-sm" 
                : "bg-white/5 border border-white/5 text-white/90 mr-auto rounded-tl-sm"
            )}
          >
            <p>{msg.text}</p>
            <p className={cn("text-[10px] mt-2 opacity-50", msg.sender === "user" ? "text-right" : "text-left")}>
              {msg.time}
            </p>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-xl border-t border-white/5">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Напишите сообщение..." 
            className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-4 pr-12 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
          />
          <button className="absolute right-1 top-1 h-8 w-8 rounded-full bg-primary flex items-center justify-center text-black hover:scale-105 transition-transform">
            <Send className="h-4 w-4 ml-0.5" />
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
