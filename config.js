/**
 * РемонтПро - конфигурация фронтенда.
 * Единственное место, где задаются адрес API и контактный телефон.
 * Подключается до script.js и quiz.js.
 *
 * API - это отдельное приложение remont-api на Amvera (gunicorn, порт 8000).
 * Домен remont-9361581.msk1.amvera.tech принадлежит статическому сайту на nginx,
 * маршрута /api/leads там нет, поэтому использовать его нельзя.
 */
(function () {
    'use strict';

    window.REMONTPRO_API_URL = window.REMONTPRO_API_URL || 'https://remont-api-9361581.msk1.amvera.tech';
    window.REMONTPRO_CONTACT_PHONE = window.REMONTPRO_CONTACT_PHONE || '+7 (926) 116-26-31';
})();
