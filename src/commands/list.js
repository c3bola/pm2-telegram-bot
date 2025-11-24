const { Markup } = require('telegraf');
const pm2Service = require('../pm2Service');
const { isAllowed } = require('../utils');

module.exports = (bot) => {
  bot.command('list', async ctx => {
    if (!isAllowed(ctx)) return ctx.reply('Acesso negado.');
    try {
      const list = await pm2Service.listProcesses();
      if (!list.length) return ctx.reply('Nenhum processo encontrado.');
      const legendRow = [
        { text: 'Nome', callback_data: 'legend_nome' },
        { text: 'Status', callback_data: 'legend_status' },
        { text: 'Restart', callback_data: 'legend_restart' },
        { text: 'Ação', callback_data: 'legend_acao' }
      ];
      const rows = list.map(proc => {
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
      await ctx.replyWithHTML('<b>Processos PM2:</b>', Markup.inlineKeyboard(keyboard));
    } catch (e) {
      ctx.reply('Erro ao listar processos.');
    }
  });
};
