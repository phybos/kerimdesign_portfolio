# kerimdesign_portfolio

Портфолио Керима Новрузова (продуктовый дизайнер и разработчик) на Astro: RU/EN-версии, кейсы, услуги и страница «Обо мне».

## Запуск

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # статическая сборка в dist/
npm run preview  # предпросмотр сборки
```

## Структура

- `src/pages/` — маршруты: `/` (RU), `/ru/*`, `/en/*`, а также `/about`, `/cases`, `/blog`
- `src/components/` — секции и обёртка `BlobCursorIsland.astro`
- `src/components/react/BlobCursor.jsx` — курсор из React Bits (Three.js, React island)
- `src/data/site.ts` — тексты, услуги, кейсы и заглушки статей для обоих языков
- `src/scripts/` — поведение сайта и эффекты в духе React Bits
- `src/styles/global.css` — стили, палитра и адаптив
- `public/ref/` — временные видео/скриншоты кейсов; `public/icons/` — иконки компаний

## Язык

При первом заходе на `/` язык определяется по `navigator.languages`; выбор вручную сохраняется в `localStorage`. Переключатель RU/EN в шапке сохраняет текущую страницу.

## Деплой

GitHub Pages собирается через `.github/workflows/deploy.yml` при пуше в `main`. Домен задан в `CNAME` (`kerimdesign.ru`), источник Pages — GitHub Actions.
