const { isAllowed } = require('../utils');
const { getConfig, setConfig } = require('../utils');

module.exports = (bot) => {
  bot.command('logPm2', async ctx => {
    if (!isAllowed(ctx)) return ctx.reply('Acesso negado.');
    const topicId = ctx.message.message_thread_id;
    if (!topicId) {
      return ctx.replyWithHTML('<b>Este comando deve ser executado dentro de um tópico do grupo de logs.</b>');
    }
    const config = getConfig();
    if (!config.logGroup) config.logGroup = { id: '', topic: { error: null, config: null } };
    const tipo = (ctx.message.text.split(' ')[1] || '').toLowerCase();
    if (tipo === 'error') {
      config.logGroup.topic.error = topicId;
    } else {
      config.logGroup.topic.config = topicId;
    }
    setConfig(config);
    ctx.replyWithHTML(`<b>Configuração salva!</b>\nGrupo de logs: <code>${config.logGroup.id}</code>\nTópico ${tipo === 'error' ? 'de erro' : 'de config'}: <code>${topicId}</code>`);
  });
};
