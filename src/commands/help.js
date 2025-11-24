const { isAllowed } = require('../utils');

module.exports = (bot) => {
  bot.command('help', async ctx => {
    if (!isAllowed(ctx)) return ctx.reply('Acesso negado.');
    let msg = `<b>🤖 Comandos disponíveis:</b>\n\n`;
    msg += `<b>/list</b> — Lista todos os processos PM2 com botões para gerenciar.\n`;
    msg += `<b>/start nome</b> — Inicia um processo.\n`;
    msg += `<b>/stop nome</b> — Para um processo.\n`;
    msg += `<b>/restart nome</b> — Reinicia um processo.\n`;
    msg += `<b>/logPm2</b> — Registra o tópico atual como destino dos logs de ações.\n`;
    msg += `<b>/logPm2 error</b> — Registra o tópico atual como destino dos logs de erro.\n`;
    msg += `\n<b>Observações:</b>\n- Apenas IDs autorizados podem usar os comandos.\n- Use os botões para ações rápidas.\n- O botão Encerrar apaga a mensagem de controle.\n`;
    ctx.replyWithHTML(msg);
  });
};
