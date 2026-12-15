[← Мови](README.md) · [English](../../README.md)

# Opensky · Перші кроки

Керуйте комп’ютером голосом або текстовими командами. Opensky — експериментальна альтернатива з відкритим кодом, натхненна проєктом [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Завантажити](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Переглянути демо (33 с)](https://saadkamal.github.io/opensky/#demo)

1. На Mac відкрийте файл DMG і перетягніть Opensky до папки **Applications**. У Windows запустіть `Setup.exe`. У Linux установіть потрібні інструменти, розпакуйте архів і виконайте `./opensky`.
2. Щоб спробувати без облікового запису, виберіть **Skip for now**, введіть `label Привіт` і натисніть <kbd>Enter</kbd>. З’явиться привітання.
3. У розділі **Settings → Connection** виберіть ChatGPT або введіть ключ API.
4. У розділі **Permissions** перевірте дозволи **Desktop control** (на Mac — **Accessibility**) і **Screen capture**. Дозвіл **Microphone** потрібен лише для голосових команд. Хмарні сервіси можуть отримувати знімки екрана й звук із мікрофона.

У версії 0.6.0 ще немає багатомовних команд. [Зберіть Opensky з вихідного коду](../../README.md#build-from-source), виберіть українську в **Settings → Connection → Language** і спробуйте `Прокрути вниз`. Розпізнавання мовлення залежить від моделі.

> **Stop** завершує сеанс. Якщо працюють глобальні сполучення клавіш, двічі натисніть <kbd>Esc</kbd> протягом секунди, щоб також приховати панель.
