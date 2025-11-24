
# pm2-telegram-bot

Gerencie seus processos do PM2 de qualquer lugar, direto do Telegram!
Este projeto nasceu para facilitar a vida de quem precisa monitorar, iniciar, parar ou reiniciar processos PM2 remotamente, sem depender de SSH ou acesso direto ao servidor. Com comandos simples e botões interativos, você controla tudo pelo seu celular.

---

## 🚀 Instalação

1. **Clone o repositório:**
	```sh
	git clone <seu-repo>
	cd pm2-telegram-bot
	```

2. **Instale as dependências:**
	```sh
	npm install
	```

3. **Configure o ambiente:**
	- Copie o arquivo `.env.example` para `.env` e preencha com seu token do bot e os IDs autorizados:
	  ```
	  TELEGRAM_BOT_TOKEN=seu_token_aqui
	  ALLOWED_IDS=123456789,987654321
	  ```

4. **(Opcional) Ajuste a configuração de logs:**
	- Edite `src/data/pm2bot.config.json` para definir o grupo e tópicos de logs, se desejar.

5. **Inicie o bot:**
	```sh
	node src/pm2fnbr.js
	```

---

## 📁 Estrutura de Diretórios

```
src/
  commands/         # Comandos do bot (/list, /start, /stop, etc)
  data/             # Configurações persistentes (ex: pm2bot.config.json)
  handlers.js       # Handler para botões interativos do Telegram
  pm2fnbr.js        # Ponto de entrada do bot
  pm2Service.js     # Integração com a API do PM2
  utils.js          # Funções utilitárias (permissão, config, logs)
package.json        # Dependências e scripts do projeto
.env.example        # Exemplo de variáveis de ambiente
README.md           # Documentação do projeto
```

**Por que essa estrutura?**
A ideia é separar bem as responsabilidades:
- Cada comando tem seu próprio arquivo, facilitando manutenção e adição de novos comandos.
- Utilitários e integrações ficam isolados, deixando o código principal mais limpo.
- Configurações sensíveis e persistentes ficam em `data/` e `.env`, fora do versionamento quando necessário.

---

## 🤖 Como funciona?

- Só IDs autorizados podem usar os comandos.
- Use `/list` para ver todos os processos PM2 e gerencie com botões.
- Comandos como `/start nome`, `/stop nome`, `/restart nome` funcionam direto no chat.
- O bot pode registrar logs de ações e erros em grupos/tópicos do Telegram.

---

## 🛠️ Comandos disponíveis

- `/list` — Lista todos os processos PM2 com botões para gerenciar.
- `/start nome` — Inicia um processo.
- `/stop nome` — Para um processo.
- `/restart nome` — Reinicia um processo.
- `/logPm2` — Define o tópico atual para logs de ações.
- `/logPm2 error` — Define o tópico atual para logs de erro.
- `/help` — Mostra todos os comandos.

---

Ficou com dúvida?
Abra uma issue ou mande um salve no Telegram!
Gerencie seu PM2 com praticidade e segurança 🚦

---
