# Граф Аверин · Уютные дела

Уютная браузерная игра-поиск предметов по мотивам романов Виктора Дашкевича. 10 дел, 160 предметов, вывод сыщика в каждом деле.

## Telegram Mini App

Бот: [@Averin_Game_bot](https://t.me/Averin_Game_bot) — кнопка «Играть» в меню и кнопка «Открыть игру» в ответ на /start.

Бот и само приложение работают на **Telegram Serverless** (без своего сервера):
- `tgcloud/handlers/message.js` — ответы на /start и /help;
- `tgcloud.jsonc` — хостинг статики из `dist/` на `https://app<id>.tgcloud.ai/`;
- `tgcloud/schema.js` — пустая схема (база не нужна: прогресс в localStorage + Telegram CloudStorage).

Деплой после изменений:

```
npm run deploy        # сборка dist/ + tgcloud push
```

Первый раз нужен CLI-токен: @BotFather → @Averin_Game_bot → Serverless → CLI Access → Access token (формат `app<id>:<секрет>`), затем `npx tgcloud login` (или переменная `TGCLOUD_TOKEN`). Адрес приложения печатает `push`; после изменения адреса его нужно прописать в `APP_URL` в `tgcloud/handlers/message.js` и в кнопке меню бота.

## Запуск на iPhone

1. Запустите на компьютере `./start.sh` — появится адрес вида `http://192.168.x.x:4173/` и QR-код.
2. Подключите iPhone к той же Wi-Fi и отсканируйте QR-код камерой (или откройте адрес в Safari).
3. В Safari нажмите **«Поделиться» → «На экран „Домой“»**. Игра появится на домашнем экране с иконкой «ГА», заставкой и запустится во весь экран без адресной строки.

Компьютер должен быть включён, пока игра открывается по Wi-Fi. Прогресс хранится в памяти браузера/веб-приложения на iPhone.

## Полноценное PWA (офлайн, без компьютера)

В проекте есть `manifest.webmanifest`, `sw.js` и иконки: на HTTPS-хостинге игра ставится как офлайн-приложение. Загрузите папку целиком на любой статический хостинг (Netlify Drop, Cloudflare Pages, GitHub Pages), откройте ссылку в Safari на iPhone и добавьте на экран «Домой». После первого запуска игра работает без интернета.

## Локально

```
python3 -m http.server 4173 --bind 0.0.0.0
```

Открыть: `http://localhost:4173/`.

## Структура

- `index.html` — оболочка, meta для iOS/PWA, подключение скриптов.
- `styles.css` — оформление и адаптив (320–1440 px, safe-area).
- `game.js` — логика: маршруты, комнаты, коробки, подсказки, тайники, вывод сыщика, сохранение в `localStorage` (`grafin-tidy-v2`).
- `data.js` — 10 дел: предметы, категории, тайники, версии вывода, цитаты.
- `icons.js`, `rooms.js`, `rooms-extra.js` — SVG-иконки предметов и 10 комнат.
- `manifest.webmanifest`, `sw.js` — PWA-манифест и офлайн-кеш.
- `assets/` — обложки, иконки, заставки для iPhone; `fonts/` — локальные шрифты.
- `tgcloud/`, `tgcloud.jsonc`, `scripts/build.sh` — Telegram Serverless: бот и хостинг Mini App.
- `start.sh` — локальный сервер для компьютера/iPhone по Wi-Fi.
