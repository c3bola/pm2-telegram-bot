const { isAllowed, getConfig, sendLog } = require('./utils');
const pm2Service = require('./pm2Service');

module.exports = (bot) => {
  bot.on('callback_query', async ctx => {
    if (!isAllowed(ctx)) return ctx.answerCbQuery('Acesso negado.', { show_alert: true });
    const [action, name] = ctx.callbackQuery.data.split('_');
    if (ctx.callbackQuery.data === 'close_all') {
      try {
        await ctx.deleteMessage();
      } catch (e) {
        await ctx.answerCbQuery('Não foi possível deletar a mensagem.', { show_alert: true });
      }
      return;
    }
    try {
      await ctx.answerCbQuery('Executando ação, aguarde...', { show_alert: true });
      let cmdLabel = '';
      let statusAntes = '';
      let statusDepois = '';
      const listAntes = await pm2Service.listProcesses();
      const procAntes = listAntes.find(p => p.name === name);
      if (procAntes) statusAntes = procAntes.pm2_env.status;
      if (action === 'restart') { await pm2Service.restartProcess(name); cmdLabel = 'REINICIAR'; }
      if (action === 'stop')    { await pm2Service.stopProcess(name);    cmdLabel = 'PARAR';    }
      if (action === 'start')   { await pm2Service.startProcess(name);   cmdLabel = 'INICIAR';   }
      const listDepois = await pm2Service.listProcesses();
      const procDepois = listDepois.find(p => p.name === name);
      if (procDepois) statusDepois = procDepois.pm2_env.status;
      const legendRow = [
        { text: 'Nome', callback_data: 'legend_nome' },
        { text: 'Status', callback_data: 'legend_status' },
        { text: 'Restart', callback_data: 'legend_restart' },
        { text: 'Ação', callback_data: 'legend_acao' }
      ];
      const rows = listDepois.map(proc => {
        const isOnline = proc.pm2_env.status === 'online';
        const statusIcon = isOnline ? '🟢' : '🔴';
        const actionBtn = isOnline
          ? { text: '⛔️', callback_data: `stop_${proc.name}` }
          : { text: '❇️', callback_data: `start_${proc.name}` };
        return [
          { text: proc.name, callback_data: `info_${proc.name}` },
          { text: statusIcon, callback_data: `status_${proc.name}` },
          { text: '♻️', callback_data: `restart_${proc.name}` },
          actionBtn
        ];
      });
      const closeRow = [
        { text: 'Encerrar', callback_data: 'close_all' }
      ];
      const keyboard = [legendRow, ...rows, closeRow];
      await ctx.editMessageReplyMarkup({ inline_keyboard: keyboard });
      await sendLog(ctx, action, name);
      await ctx.answerCbQuery('Comando executado!', { show_alert: true });
    } catch (e) {
      const config = getConfig();
      const groupId = config.logGroup?.id;
      const topicId = config.logGroup?.topic?.error || config.logGroup?.topic?.config;
      if (groupId && topicId) {
        const logMsg =
`<b>#ERRO ❌</b>\n\n` +
`<b>• 👤 Adm:</b> <a href=\"tg://user?id=${ctx.from.id}\">${ctx.from.username ? '@'+ctx.from.username : ctx.from.first_name}</a>\n` +
`<b>• 📝 Ação:</b> ${action ? action.toUpperCase() : ''} processo <b>${name || ''}</b>\n` +
`<b>• ⚠️ Erro:</b> <pre>${e.message}</pre>\n\n`;
        try {
          await ctx.telegram.sendMessage(groupId, logMsg, {
            parse_mode: 'HTML',
            message_thread_id: topicId
          });
        } catch (e) {}
      }
      await ctx.answerCbQuery('Erro ao executar comando.', { show_alert: true });
    }
  });
};
