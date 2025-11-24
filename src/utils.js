const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, 'data/pm2bot.config.json');

function getConfig() {
  if (!fs.existsSync(configPath)) {
    return { logGroup: { id: '', topic: { error: null, config: null } } };
  }
  const raw = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  if (!raw.logGroup) {
    return {
      logGroup: {
        id: raw.logGroupId || '',
        topic: {
          error: raw.logTopicError || null,
          config: raw.logTopicConfig || null
        }
      }
    };
  }
  return raw;
}
function setConfig(newConfig) {
  fs.writeFileSync(configPath, JSON.stringify(newConfig, null, 2));
}

const allowedIds = process.env.ALLOWED_IDS
  ? process.env.ALLOWED_IDS.split(',').map(id => id.trim())
  : [];

function isAllowed(ctx) {
  return allowedIds.includes(String(ctx.from.id));
}

async function sendLog(ctx, action, name) {
  const config = getConfig();
  const groupId = config.logGroup?.id;
  const topicId = config.logGroup?.topic?.config;
  if (groupId && topicId) {
    const actionMap = {
      start: 'INICIAR',
      stop: 'PARAR',
      restart: 'REINICIAR'
    };
    const actionIcon = {
      start: '❇️',
      stop: '⛔️',
      restart: '♻️'
    };
    const logMsg =
      `<b>#CONFIG 🛠️</b>\n\n` +
      `• <b>Adm:</b> <a href="tg://user?id=${ctx.from.id}">${ctx.from.username ? '@'+ctx.from.username : ctx.from.first_name}</a>\n` +
      `• <b>Ação:</b> <b>${actionIcon[action] || ''} ${actionMap[action] || action.toUpperCase()}</b> processo <b>${name}</b>`;
    try {
      await ctx.telegram.sendMessage(groupId, logMsg, {
        parse_mode: 'HTML',
        message_thread_id: topicId
      });
    } catch (e) {}
  }
}

module.exports = { getConfig, setConfig, isAllowed, sendLog };
