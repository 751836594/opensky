[← Jazyky](README.md) · [English](../../README.md)

# Opensky · Prvé kroky

Ovládajte počítač hlasom alebo písanými príkazmi. Opensky je experimentálna alternatíva s otvoreným zdrojovým kódom inšpirovaná projektom [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Stiahnuť Opensky](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Pozrieť ukážku (33 s)](https://saadkamal.github.io/opensky/#demo)

1. Na Macu otvorte súbor DMG a presuňte Opensky do priečinka **Applications**. Vo Windowse spustite `Setup.exe`. V Linuxe nainštalujte potrebné nástroje, rozbaľte archív a spustite `./opensky`.
2. Bez účtu vyberte **Skip for now**, napíšte `label Ahoj` a stlačte <kbd>Enter</kbd>. Zobrazí sa pozdrav.
3. V ponuke **Settings → Connection** vyberte ChatGPT alebo zadajte kľúč API.
4. V časti **Permissions** skontrolujte **Desktop control** (na Macu **Accessibility**) a **Screen capture**. **Microphone** povoľte iba na hlasové ovládanie. Cloudové služby môžu prijímať snímky obrazovky a zvuk z mikrofónu.

Verzia 0.6.0 ešte nepodporuje viacjazyčné príkazy. [Zostavte Opensky zo zdrojového kódu](../../README.md#build-from-source), v ponuke **Settings → Connection → Language** vyberte slovenčinu a skúste `Posuň stránku nadol`. Rozpoznávanie reči závisí od modelu.

> Tlačidlo **Stop** ukončí reláciu. Ak fungujú globálne klávesové skratky, dvojitým stlačením <kbd>Esc</kbd> do jednej sekundy skryjete aj lištu.
