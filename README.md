# lenny.wtf

Личный сайт — SSR-приложение на Astro с живыми виджетами: часы, погода,
граф контрибуций GitHub и проигрыватель из Koito.

## Стек

- **Astro 7** — SSR (`output: server`), адаптер `@astrojs/node` (standalone), ClientRouter
- **React 19** — "острова" виджетов с ленивой загрузкой и скелетами
- **Tailwind CSS v4** (+ `@tailwindcss/typography`)
- **TypeScript**
- Шрифты: Geist, Geist Mono (`@fontsource-variable/*`)
- Иконки: Boxicons, Simple Icons, Devicons

## Страницы

| Путь | Описание |
| --- | --- |
| `/` | Главная: виджеты и 88x31-кнопки |
| `/cv` | Резюме; данные в `src/pages/cv/cv.yml` |
| `/uses` | Техника; данные в `src/pages/uses/uses.yml`, по карточке на устройство |
| `/404` | Страница «не найдено» |

## Виджеты и API

Виджеты на главной — React-острова (`src/components/islands/`), подтягивают данные
с собственных JSON-эндпоинтов, показывают скелетоны (`role="status"`) до загрузки:

- `~/current_time` — часы по Europe/Moscow, фиксированная ширина цифр (`tabular-nums`)
- `~/wttr` — погода в Москве, [wttr.in](https://wttr.in), кэш 10 минут (`/api/weather`)
- `~/github_activity` — граф контрибуций, github-contributions-api, кэш 30 минут (`/api/github`)
- `~/koito` — сейчас играет / последний трек ([Koito](https://koito.lenny.wtf)),
  опрос каждые 30 с; название альбома догружается отдельным запросом, обложка — 128×128 (`/api/koito`)

## Возможности

- **Тёмная/светлая тема**: класс `light` на `<html>` переназначает zinc-токены;
  выбор сохраняется в `localStorage`, в компонентах нет захардкоженных цветов
- **Снегопад**: чистый CSS без клиентского JS; активен декабрь–февраль по Europe/Moscow,
  не перезапускается при переходах ClientRouter, отключается при `prefers-reduced-motion`
- **88x31-кнопки**: у кнопки «lennydot» — тултип при наведении и копирование ссылки
  на картинку по клику (Clipboard API)
- **Дизайн-система карточек**: `Card` / `CardLink` (astro + react-зеркала),
  единые фреймы, заголовки `~/name` и скелетоны

## Структура

```
src/
  components/        виджеты (React), карточки, скелетоны, снегопад, навигация
  components/islands/ ленивые обёртки виджетов
  layouts/           Layout.astro: head, тема, ClientRouter, Snowfall
  pages/             страницы и api/ (JSON-эндпоинты)
  styles/global.css  токены тем, keyframes, утилиты
public/              статика: 88x31-кнопки, картинки
```

## Разработка

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # сборка в dist/
```

Prod-запуск (standalone-сервер):

```sh
node dist/server/entry.mjs   # порт из переменной окружения PORT
```

Сборочные переменные задаются в `astro.config.mjs`: `BUILD_TIME`, `COMMIT_HASH`
(из окружения, иначе `unknown`), `KOITO_URL`. Футер показывает версию, коммит и дату сборки.

## Docker

Многоэтапный `Dockerfile` (node:22-alpine): сборка с `COMMIT_HASH` build-аргументом,
рантайм-образ только с `dist`, работает от пользователя `node`, порт 4321, healthcheck.

```sh
docker build --build-arg COMMIT_HASH=$(git rev-parse --short HEAD) -t snoops .
docker run -p 4321:4321 snoops
```

`Caddyfile` — пример обратного прокси с security-заголовками и JSON-логами.
