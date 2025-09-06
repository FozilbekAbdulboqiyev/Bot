const TelegramBot = require("node-telegram-bot-api");
const cron = require("node-cron");

const token = "7321118808:AAFVA6OnTat6zaw-nk21a1wn2WnDC9whwtQ";
const channelId = "@Developerkasansay";  // Kanal username yoki ID

const bot = new TelegramBot(token, { polling: true });

// Test uchun /start buyrug'i
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Salom! Bot ishga tushdi 🚀");
});

// Har kuni soat 10:00 da xabar yuborish
cron.schedule("0 10 * * *", () => {
  bot.sendMessage(channelId, "🌅 Assalomu alaykum! Bugungi tonggi xabar.");
});

// Har kuni soat 16:00 da xabar yuborish
cron.schedule("0 17 * * *", () => {
  bot.sendMessage(channelId, "🌇 Salom! Bu esa tushlikdan keyingi xabar.");
});

// Foydalanuvchi `post:` bilan yozsa, kanalga yuboriladi
bot.on("message", (msg) => {
  if (msg.text && msg.text.startsWith("post:")) {
    const text = msg.text.replace("post:", "").trim();
    bot.sendMessage(channelId, text);
    bot.sendMessage(msg.chat.id, "✅ Xabar kanalda chiqarildi!");
  }
});
