[← Езици](README.md) · [English](../../README.md)

# Opensky · Първи стъпки

С Opensky управлявате компютъра си с глас или текст. Това е експериментална алтернатива с отворен код, вдъхновена от [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Изтегляне](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Демо (33 сек.)](https://saadkamal.github.io/opensky/#demo)

1. На Mac отворете DMG файла и плъзнете Opensky в **Applications**. В Windows стартирайте `Setup.exe`. Под Linux инсталирайте нужните инструменти, разархивирайте файла и изпълнете `./opensky`.
2. За проба без регистрация изберете **Skip for now**, въведете `label Здравей` и натиснете <kbd>Enter</kbd>. Ще видите кратък поздрав.
3. В **Settings → Connection** изберете ChatGPT или въведете API ключ.
4. В **Permissions** проверете **Desktop control** (**Accessibility** на Mac) и **Screen capture**. **Microphone** е нужен само за гласови команди. Облачните услуги може да получават екранни снимки и звук.

Версия 0.6.0 още не поддържа многоезични команди. [Компилирайте Opensky от изходния код](../../README.md#build-from-source), изберете български от **Settings → Connection → Language** и пробвайте `Превърти надолу`. Гласовата поддръжка зависи от модела.

> **Stop** прекратява сесията. При активни глобални клавишни комбинации двойното натискане на <kbd>Esc</kbd> за секунда скрива и лентата.
