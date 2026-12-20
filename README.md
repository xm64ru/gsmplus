# GSM+ (`gsmplus`)

Многостраничный сайт сервиса программной разблокировки телефонов для публикации на **GitHub Pages**.

## Структура проекта

- `index.html` — главная страница / лендинг (экстренный блок от мошенников, услуги, цены, форма в Telegram, видео-кейс, отзывы, карта Саратова, FAQ)
- `services/` — SEO-страницы под ключевые направления и бренды:
  - `moshenniki-icloud.html` — разблокировка от мошенников (чужой Apple ID / iCloud, Android)
  - `apple.html` — Apple iPhone / iPad
  - `samsung.html` — Samsung (FRP, экран)
  - `xiaomi.html` — Xiaomi / Redmi / POCO (Mi Account, FRP)
  - `huawei.html` — Huawei / Honor (Huawei ID, FRP)
  - `android-frp.html` — Realme / OPPO / Vivo / Tecno / Infinix
  - `carrier-mdm.html` — MDM, кредитные блокировки и отвязка от оператора (Carrier / SIM Lock)
  - `remote-b2b.html` — удалённая разблокировка по всему миру и B2B для мастеров и СЦ
- `assets/css/styles.css` — адаптивные стили
- `assets/js/config.js` — настройки контактов (Telegram, телефон, ссылка на Авито, URL прокси для Telegram-бота)
- `assets/js/main.js` — мобильное меню, подстановка контактов, отправка формы в Telegram
- `assets/media/case-unlock.mp4` — видео-кейс «до и после»
- `sitemap.xml` и `robots.txt` — для индексации в Яндексе и Google

## Быстрая настройка

1. Откройте `assets/js/config.js` и укажите ваш реальный `telegramUsername`, `phoneDisplay`, `phoneHref` и `avitoUrl`.
2. Если хотите отправку заявок напрямую в Telegram-бот (без перехода в чат), укажите `telegramBotEndpoint` на ваш серверный прокси / Cloudflare Worker. Не добавляйте секретный `BOT_TOKEN` в публичный репозиторий.
3. При необходимости обновите `sitemap.xml` и `robots.txt`, если подключите свой домен.
