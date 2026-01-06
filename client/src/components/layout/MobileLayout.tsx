import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import bgTexture from "@assets/generated_images/dark_luxury_abstract_background_texture_with_subtle_gold_dust.png";

interface MobileLayoutProps {
  children: ReactNode;
  className?: string;
  hideNav?: boolean;
}

export function MobileLayout({ children, className, hideNav = false }: MobileLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden font-sans">
      {/* Background Texture */}
      <div 
        className="fixed inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `url(${bgTexture})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Overlay Gradient */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-background/80 via-background/90 to-background pointer-events-none" />

      {/* Content */}
      <main className={`relative z-10 pb-20 px-4 pt-6 ${className}`}>
        {children}
      </main>

      {!hideNav && <BottomNav />}
    </div>
  );
}
