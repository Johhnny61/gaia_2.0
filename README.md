# Gaia Design — Premium Landing

## Запуск

```bash
cp .env.example .env
# Заполните VITE_TELEGRAM_BOT_TOKEN и VITE_TELEGRAM_CHAT_ID

npm install
npm run dev
```

Только фронтенд — **сервер не нужен**. `npm run dev` запускает Vite.

## Telegram (заявки с фронтенда)

В `.env`:

```env
VITE_TELEGRAM_BOT_TOKEN=...
VITE_TELEGRAM_CHAT_ID=...
```

Запрос идёт на `/telegram/bot.../sendPhoto` → проксируется в Telegram API:
- **dev:** Vite proxy (`vite.config.ts`)
- **production:** `vercel.json` rewrite (Vercel) или аналог на вашем хостинге

Фото отправляется через `sendPhoto` с подписью (имя, описание, контакт).

## Контент

Файл **[`.content`](.content)** — все тексты и данные сайта.

## Сборка

```bash
npm run build
npm run preview
```
