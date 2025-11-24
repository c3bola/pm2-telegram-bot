require('dotenv').config();
const { Telegraf } = require('telegraf');
const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

// Carrega comandos
const commands = [
  require('./commands/list'),
  require('./commands/start'),
  require('./commands/stop'),
  require('./commands/restart'),
  require('./commands/help'),
  require('./commands/logPm2'),
];
commands.forEach(register => register(bot));

// Carrega handler de callback_query
require('./handlers')(bot);

bot.launch();
