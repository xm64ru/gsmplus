/**
 * GSM+ — Настройки контактов и Telegram-бота.
 *
 * Замените заглушки на ваши реальные контакты перед публикацией:
 * - telegramUsername: username без символа @ (например, "gsmplus_saratov")
 * - phoneDisplay: красивый формат для отображения
 * - phoneHref: формат для ссылки tel: (только + и цифры)
 * - telegramBotEndpoint: URL вашего прокси/Cloudflare Worker для безопасной отправки заявок в Telegram-бот.
 *   (НЕ размещайте секретный BOT_TOKEN напрямую в публичном репозитории GitHub Pages!)
 */
window.GSMPLUS_CONFIG = {
  brandName: "GSM+",
  city: "Саратов",
  address: "ул. Рахова, 58/60",
  telegramUsername: "oraclebase",
  phoneDisplay: "+7 (927) 917-17-03",
  phoneHref: "+79279171703",
  avitoUrl: "https://www.avito.ru/brands/632dbda38ece9f778f3ce26311889770",
  telegramBotEndpoint: ""
};
