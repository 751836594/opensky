[← Jazyky](README.md) · [English](../../README.md)

# Opensky · Začínáme

Ovládejte počítač hlasem i textem. Opensky je experimentální alternativa s otevřeným zdrojovým kódem inspirovaná projektem [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Stáhnout Opensky](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Přehrát ukázku (33 s)](https://saadkamal.github.io/opensky/#demo)

1. Na Macu otevřete soubor DMG a přetáhněte Opensky do složky **Applications**. Ve Windows spusťte `Setup.exe`. V Linuxu nainstalujte potřebné nástroje, rozbalte archiv a spusťte `./opensky`.
2. Pro vyzkoušení bez účtu zvolte **Skip for now**, zadejte `label Ahoj` a stiskněte <kbd>Enter</kbd>. Uvidíte pozdrav.
3. V nabídce **Settings → Connection** vyberte ChatGPT nebo zadejte klíč API.
4. V části **Permissions** zkontrolujte **Desktop control** (na Macu **Accessibility**) a **Screen capture**. **Microphone** povolte jen pro hlasové ovládání. Cloudové služby mohou přijímat snímky obrazovky a zvuk z mikrofonu.

Verze 0.6.0 ještě nepodporuje vícejazyčné příkazy. [Sestavte Opensky ze zdrojového kódu](../../README.md#build-from-source), v nabídce **Settings → Connection → Language** zvolte češtinu a zkuste `Posuň stránku dolů`. Podpora hlasového ovládání závisí na modelu.

> Tlačítkem **Stop** ukončíte relaci. S globálními zkratkami skryjete i lištu dvojím stisknutím <kbd>Esc</kbd> během sekundy.
