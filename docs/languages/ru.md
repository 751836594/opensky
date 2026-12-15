[← Языки](README.md) · [English](../../README.md)

# Opensky · Первые шаги

Управляйте компьютером голосом или вводите команды с клавиатуры. Opensky — экспериментальная альтернатива с открытым исходным кодом, вдохновлённая проектом [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Скачать](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Смотреть демо (33 с)](https://saadkamal.github.io/opensky/#demo)

1. На Mac откройте файл DMG и перетащите Opensky в папку **Applications**. В Windows запустите `Setup.exe`. В Linux установите нужные утилиты, распакуйте архив и выполните `./opensky`.
2. Для пробы без регистрации выберите **Skip for now**, введите `label Привет` и нажмите <kbd>Enter</kbd>. На экране ненадолго появится приветствие.
3. В разделе **Settings → Connection** выберите ChatGPT или введите API-ключ.
4. В **Permissions** проверьте разрешения **Desktop control** (на Mac — **Accessibility**) и **Screen capture**. Включайте **Microphone** только для голосовых команд. Облачные сервисы могут получать снимки экрана и звук с микрофона.

В версии 0.6.0 ещё нет многоязычных команд. [Соберите Opensky из исходного кода](../../README.md#build-from-source), выберите русский язык в **Settings → Connection → Language** и попробуйте `Прокрути вниз`. Распознавание речи зависит от модели.

> **Stop** завершает сеанс. Если работают глобальные сочетания клавиш, дважды нажмите <kbd>Esc</kbd> в течение секунды, чтобы заодно скрыть панель.
