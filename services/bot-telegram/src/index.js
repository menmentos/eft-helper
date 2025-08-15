import { Telegraf } from 'telegraf';
const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) { console.error('No TELEGRAM_BOT_TOKEN'); process.exit(1); }
const bot = new Telegraf(token);
bot.start((ctx)=> ctx.reply('EFT бот запущен. Команды: /boss, /price <item>'));
bot.command('boss', (ctx)=> ctx.reply('Свежие репорты боссов смотри на сайте. (Заглушка)'));
bot.command('price', (ctx)=> {
  const q = ctx.message.text.split(' ').slice(1).join(' ');
  ctx.reply(q? `Цена на ${q}: заглушка` : 'Использование: /price GPU');
});
bot.launch();
console.log('[bot-telegram] started');
