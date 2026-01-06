import { motion } from "framer-motion";
import { Calendar, MapPin, Users } from "lucide-react";

interface EventCardProps {
  title: string;
  date: string;
  location: string;
  guests: string;
  image: string;
  isVip?: boolean;
}

export function EventCard({ title, date, location, guests, image, isVip }: EventCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="relative overflow-hidden rounded-xl bg-card border border-white/5 group"
    >
      <div className="relative h-40">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
        {isVip && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-primary text-black text-xs font-bold rounded-sm uppercase tracking-wider">
            VIP Only
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-center gap-2 text-primary text-xs font-medium mb-2">
          <Calendar className="h-3 w-3" />
          <span>{date}</span>
        </div>
        
        <h3 className="text-lg font-display font-bold text-white mb-4">{title}</h3>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-white/5 pt-3">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span>{guests}</span>
          </div>
        </div>
        
        <button className="w-full mt-4 py-2 rounded bg-white/5 hover:bg-primary hover:text-black text-white text-xs uppercase tracking-widest transition-all duration-300 border border-white/5 hover:border-primary font-medium">
          Записаться
        </button>
      </div>
    </motion.div>
  );
}
