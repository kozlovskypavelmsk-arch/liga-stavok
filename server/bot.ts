import { Bot, InlineKeyboard } from "grammy";

if (!process.env.TELEGRAM_BOT_TOKEN) {
  throw new Error("TELEGRAM_BOT_TOKEN is not set");
}

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);

// Get the webapp URL from environment or use default
const getWebAppUrl = () => {
  if (process.env.REPLIT_DEPLOYMENT_URL) {
    return process.env.REPLIT_DEPLOYMENT_URL;
  }
  if (process.env.REPL_SLUG && process.env.REPL_OWNER) {
    return `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co`;
  }
  return process.env.WEBAPP_URL || "https://localhost:5000";
};

// Handle /start command
bot.command("start", async (ctx) => {
  const firstName = ctx.from?.first_name || "Участник";
  
  const keyboard = new InlineKeyboard()
    .webApp("Войти в Клуб", getWebAppUrl());

  await ctx.reply(
    `${firstName}.\n\nВаш доступ в Elite Club ожидает подтверждения.\n\nВойдите в приложение и введите уникальный код для активации членства.`,
    {
      reply_markup: keyboard,
      parse_mode: "HTML",
    }
  );
});

// Handle any other message
bot.on("message", async (ctx) => {
  const keyboard = new InlineKeyboard()
    .webApp("Войти в Клуб", getWebAppUrl());

  await ctx.reply(
    "Используйте кнопку ниже для входа в Клуб.",
    {
      reply_markup: keyboard,
    }
  );
});

// Function to send notification to user
export async function sendAccessConfirmation(chatId: string, firstName: string) {
  try {
    await bot.api.sendMessage(
      chatId,
      `${firstName}, ваш доступ в Elite Club подтверждён.\n\nДобро пожаловать в закрытое пространство Лиги Ставок.`
    );
  } catch (error) {
    console.error("Failed to send confirmation message:", error);
  }
}

export async function startBot() {
  try {
    await bot.api.setMyCommands([
      { command: "start", description: "Войти в Elite Club" },
    ]);

    await bot.api.setMyDescription(
      "Закрытый клуб для участников, управляющих крупными решениями.\n\nДоступ строго по приглашению."
    );

    await bot.api.setMyShortDescription(
      "Elite Club. Доступ по приглашению."
    );

    bot.start({
      onStart: () => {
        console.log("Telegram bot started");
      },
    }).catch((error: any) => {
      if (error?.error_code === 409) {
        console.log("Bot already running in another instance, skipping polling");
      } else {
        console.error("Bot polling error:", error);
      }
    });
  } catch (error) {
    console.error("Failed to start Telegram bot:", error);
  }
}

export { bot };
