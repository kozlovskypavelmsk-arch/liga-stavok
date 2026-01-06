import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useTelegram } from "./telegram";
import { authenticateWithTelegram, verifyUser as verifyUserApi } from "./api";
import type { User } from "@shared/schema";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  isVerified: boolean;
  verify: (code: string) => Promise<void>;
  isVerifying: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { tg } = useTelegram();

  const isVerified = user?.isVerified === "true";

  useEffect(() => {
    async function authenticate() {
      try {
        if (tg && tg.initDataUnsafe?.user) {
          const telegramUser = tg.initDataUnsafe.user;
          const authenticatedUser = await authenticateWithTelegram({
            telegramId: telegramUser.id.toString(),
            firstName: telegramUser.first_name,
            lastName: telegramUser.last_name,
            username: telegramUser.username,
          });
          setUser(authenticatedUser);
        } else {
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

  const verify = async (code: string) => {
    if (!user) return;
    
    setIsVerifying(true);
    try {
      const telegramId = tg?.initDataUnsafe?.user?.id?.toString() || "demo_user";
      const firstName = tg?.initDataUnsafe?.user?.first_name || user.firstName || "Участник";
      
      const verifiedUser = await verifyUserApi({
        userId: user.id,
        code,
        telegramId,
        firstName,
      });
      setUser(verifiedUser);
    } catch (err) {
      throw err;
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, error, isVerified, verify, isVerifying }}>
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
