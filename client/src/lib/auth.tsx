import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useTelegram } from "./telegram";
import { authenticateWithTelegram } from "./api";
import type { User } from "@shared/schema";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { tg } = useTelegram();

  useEffect(() => {
    async function authenticate() {
      try {
        // In Telegram Web App
        if (tg && tg.initDataUnsafe?.user) {
          const telegramUser = tg.initDataUnsafe.user;
          const authenticatedUser = await authenticateWithTelegram({
            telegramId: telegramUser.id.toString(),
            firstName: telegramUser.first_name,
            lastName: telegramUser.last_name,
            username: telegramUser.username,
          });
          setUser(authenticatedUser);
        }
        // Fallback for development/testing
        else {
          const authenticatedUser = await authenticateWithTelegram({
            telegramId: "demo_user",
            firstName: "Viktor",
            lastName: "P.",
            username: "viktorprivate",
          });
          setUser(authenticatedUser);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Authentication failed");
      } finally {
        setIsLoading(false);
      }
    }

    authenticate();
  }, [tg]);

  return (
    <AuthContext.Provider value={{ user, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
