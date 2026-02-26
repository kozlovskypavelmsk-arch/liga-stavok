import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import bgTexture from "@assets/generated_images/deep_graphite_luxury_texture_with_subtle_dark_green_undertones.png";

interface MobileLayoutProps {
  children: ReactNode;
  className?: string;
  hideNav?: boolean;
}

export function MobileLayout({ children, className, hideNav = false }: MobileLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden font-sans selection:bg-primary/20">
      {/* Background Texture - Very subtle */}
      <div 
        className="fixed inset-0 z-0 opacity-20 pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url(${bgTexture})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Heavy Vignette */}
      <div className="fixed inset-0 z-0 bg-radial-gradient from-transparent via-background/50 to-background pointer-events-none" />

      {/* Content */}
      <main className={`relative z-10 pb-24 px-6 pt-24 h-[100dvh] flex flex-col overflow-y-auto ${className}`} style={{ overscrollBehaviorY: 'contain', WebkitOverflowScrolling: 'touch' }}>
        {children}
      </main>

      {!hideNav && <BottomNav />}
    </div>
  );
}
