# Gaia Design — Premium Landing

Премиальный минималистичный лендинг швейной фабрики Gaia Design.

## Стек

- React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion
- React Hook Form + Zod
- Lucide React

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:5173](http://localhost:5173)

## Сборка

```bash
npm run build
npm run preview
```

## Структура

```
src/
├── components/
│   ├── Header.tsx       # Фиксированная навигация
│   ├── Hero.tsx         # Первый экран
│   ├── About.tsx        # О нас
│   ├── Catalog.tsx      # Горизонтальная галерея
│   ├── CatalogSlide.tsx # Слайд каталога
│   ├── OrderForm.tsx    # Форма заявки
│   ├── Process.tsx      # Этапы производства
│   └── Footer.tsx       # Подвал
├── constants/           # Данные навигации, каталога, этапов
├── schemas/             # Zod-схемы валидации
└── types/               # TypeScript интерфейсы
```

## Интеграция API

В `OrderForm.tsx` метод `onSubmit` формирует `FormData` и готов к подключению endpoint (например, Telegram-бот). Раскомментируйте блок `fetch('/api/orders', ...)`.

## Особенности UX

- Поэкранный вертикальный скролл (`scroll-snap-type: y mandatory`)
- Card Stacking Effect — секции накладываются друг на друга через `sticky` + `z-index`
- Горизонтальный свайп в каталоге с `-webkit-overflow-scrolling: touch`
- `100dvh` для корректной высоты на мобильных
- Font-size ≥ 16px в полях формы (защита от zoom в iOS Safari)
