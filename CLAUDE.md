# Cheap Reviews

Лендинг для сбора отзывов о Supercheap с начислением бонусов.

## Стек

- **Next.js 16.1** (App Router, Turbopack)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**

## Стили

В Tailwind v4 **не использовать** `@layer components { }` — стили внутри могут не применяться.

Два варианта:
1. **Обычный CSS** — писать классы без @layer в `globals.css`
2. **Utility-first** — Tailwind классы напрямую в JSX:
   ```jsx
   <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
   ```

Текущий подход: обычный CSS в `globals.css`.

## Структура

```
app/
├── layout.tsx   # Layout с метаданными
├── page.tsx     # Главная страница с формой
└── globals.css  # Глобальные стили
```

## Запуск

```bash
npm run dev -- -p 3001
```

Всегда запускать на порте **3001**. Если порт занят — завершить процесс и перезапустить:

```bash
lsof -ti:3001 | xargs kill -9 2>/dev/null; npm run dev -- -p 3001
```

## Сборка

```bash
npm run build
npm run start -- -p 3001
```
