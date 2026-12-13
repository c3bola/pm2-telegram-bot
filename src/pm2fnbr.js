require('dotenv').config({
  path: require('path').resolve(__dirname, '../.env'),
  quiet: true
});

const { Telegraf } = require('telegraf');

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error('❌ TELEGRAM_BOT_TOKEN não encontrado!');
  process.exit(1);
}

const bot = new Telegraf(token);

console.log('✅ Token carregado!');
console.log('📋 IDs autorizados:', process.env.ALLOWED_IDS);

// Monitorar atualizações recebidas
bot.use(async (ctx, next) => {
  console.log('📩 Atualização recebida:', {
    id: ctx.from?.id,
    tipo: ctx.updateType,
    mensagem: ctx.message?.text
  });

  return next();
});

// Carregar comandos
const commands = [
  require('./commands/list'),
  require('./commands/start'),
  require('./commands/stop'),
  require('./commands/restart'),
  require('./commands/help'),
  require('./commands/logPm2'),
];

commands.forEach(register => register(bot));

// Carregar handlers
require('./handlers')(bot);

// Capturar erros
bot.catch((err, ctx) => {
  console.error('❌ Erro no bot:', err);
});

// Inicializar bot
async function init() {
  try {
    const info = await bot.telegram.getMe();

    console.log(`🤖 Bot autenticado: @${info.username}`);
    console.log('🚀 Iniciando polling...');

    await bot.launch({}, () => {
      console.log('✅ Autenticação confirmada!');
    });
  } catch (err) {
    console.error('❌ Falha na inicialização:', err);
    process.exit(1);
  }
}

init();

// Encerramento seguro
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));