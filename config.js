/* НАСТРОЙКИ. Когда сайт отдаёт server/server.mjs, он подставляет свой config.js из переменных окружения.
   api: '' = демо без сервера: квест собирается в браузере, оплата ненастоящая. */
var CONFIG = {
  api: '',
  free: true,         /* true = квест, «Утро» и «Каникулы» открыты всем без оплаты; false = снова платно */
  paid: true,         /* true = платные «Утро» и «Каникулы» показаны */
  demo: false,        /* true = кнопка «Оплатить (демо)»; false без сервера = оплата через Telegram и коды (js/pay.js) */
  prices: {one: 14.9, team: 18.9, oneRub: 390, teamRub: 490, code: 11.9, pack: 30, utro: 4.9, utroRub: 160, kan: 9.9, kanTeam: 12.9, kanRub: 320, kanTeamRub: 420},
  metrika: 115280445,  /* номер счётчика Яндекс Метрики, 0 = без статистики */
  email: 'hello@novogodnie-zatei.by', /* почта для связи на страницах */
  contact: '',         /* почта или ссылка для компаний */
  feedback: 'kvest_moroz_help' /* Telegram, куда пишут отзывы, когда сервера нет */
};
