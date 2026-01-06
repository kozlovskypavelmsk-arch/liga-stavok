import type { User, Message, InsertMessage } from "@shared/schema";

export async function authenticateWithTelegram(telegramData: {
  telegramId: string;
  firstName?: string;
  lastName?: string;
  username?: string;
}): Promise<User> {
  const response = await fetch("/api/auth/telegram", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(telegramData),
  });
  
  if (!response.ok) {
    throw new Error("Authentication failed");
  }
  
  return response.json();
}

export async function getUser(id: string): Promise<User> {
  const response = await fetch(`/api/user/${id}`);
  
  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }
  
  return response.json();
}

export async function getMessages(userId: string): Promise<Message[]> {
  const response = await fetch(`/api/messages/${userId}`);
  
  if (!response.ok) {
    throw new Error("Failed to fetch messages");
  }
  
  return response.json();
}

export async function sendMessage(message: InsertMessage): Promise<Message> {
  const response = await fetch("/api/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
  
  if (!response.ok) {
    throw new Error("Failed to send message");
  }
  
  return response.json();
}

export async function verifyUser(data: {
  userId: string;
  code: string;
  telegramId?: string;
  firstName?: string;
}): Promise<User> {
  const response = await fetch("/api/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error("Verification failed");
  }
  
  return response.json();
}
