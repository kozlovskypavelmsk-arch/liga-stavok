import { Bot, InlineKeyboard } from "grammy";

if (!process.env.TELEGRAM_BOT_TOKEN) {
  throw new Error("TELEGRAM_BOT_TOKEN is not set");
}

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);

// Get the webapp URL from environment or use default
const getWebAppUrl = () => {
  // In production, use the deployed URL
  if (process.env.REPL_SLUG && process.env.REPL_OWNER) {
    return `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co`;
  }
  // Fallback for development
  return process.env.WEBAPP_URL || "https://localhost:5000";
};

// Handle /start command
bot.command("start", async (ctx) => {
  const firstName = ctx.from?.first_name || "Участник";
  
  const keyboard = new InlineKeyboard()
    .webApp("Войти в Клуб", getWebAppUrl());

  await ctx.reply(
    `${firstName}.\n\nВаш доступ в Клуб Власти подтверждён.\n\nЭто закрытое пространство для участников, принимающих решения.`,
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

export async function startBot() {
  try {
    // Set bot commands
    await bot.api.setMyCommands([
      { command: "start", description: "Войти в Клуб Власти" },
    ]);

    // Set bot description (shown before pressing Start)
    await bot.api.setMyDescription(
      "LIGA STAVOK PRIVATE\n\nЗакрытый клуб для участников, управляющих крупными решениями.\n\nДоступ строго по приглашению."
    );

    // Set short description
    await bot.api.setMyShortDescription(
      "Клуб Власти. Доступ по приглашению."
    );

    // Start the bot
    bot.start({
      onStart: () => {
        console.log("Telegram bot started");
      },
    });
  } catch (error) {
    console.error("Failed to start Telegram bot:", error);
  }
}

export { bot };
