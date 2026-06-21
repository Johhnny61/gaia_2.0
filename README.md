# Gaia Design — Premium Landing

## Контент сайта

Весь контент — в файле **[`.content`](.content)** (формат `KEY=VALUE`, как `.env`).

```bash
cp .content .content.backup   # перед правками
```

После изменения `.content` перезапустите dev-сервер.

## Запуск

```bash
cp .env.example .env
npm install
npm run dev
```

## Переменные окружения

| Файл | Назначение |
|---|---|
| `.content` | Тексты, изображения, каталог, контакты |
| `.env` | Telegram bot token, API port |

## Маршруты

- `/` — лендинг с поэкранным скроллом
- `/product/:id` — страница продукта с галереей

## Telegram API

`POST /api/order` — разовая отправка заявки в Telegram (см. `server/index.ts`).
