const pm2Service = require('../pm2Service');
const { isAllowed, sendLog } = require('../utils');

module.exports = (bot) => {
  bot.command('start', async ctx => {
    if (!isAllowed(ctx)) return ctx.reply('Acesso negado.');
    const [cmd, param] = ctx.message.text.split(' ');
    if (!param) {
      const list = await pm2Service.listProcesses();
      if (!list.length) return ctx.reply('Nenhum processo encontrado.');
      let helpMsg = `<b>Como usar:</b>\n`;
      helpMsg += `Use <code>${cmd} nome_do_processo</code> para executar o comando em um processo.\n\n`;
      helpMsg += `<b>Processos disponíveis:</b>\n`;
      list.forEach(proc => {
        helpMsg += `<code>${cmd} ${proc.name}</code>\n`;
      });
      return ctx.replyWithHTML(helpMsg);
    }
    try {
      await pm2Service.startProcess(param);
      ctx.replyWithHTML(`<b>START:</b> <pre>${param}</pre>`);
      await sendLog(ctx, 'start', param);
    } catch (e) {
      ctx.reply('Erro ao executar comando.');
    }
  });
};
