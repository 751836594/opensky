[← Nyelvek](README.md) · [English](../../README.md)

# Opensky · Első lépések

Vezéreld gépedet hanggal vagy szöveggel. Az Opensky az [OpenAI Skydive](https://openai.com/index/meet-skydive/) ihlette kísérleti, nyílt forráskódú alternatíva.

[Letöltés](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Bemutató (33 mp)](https://saadkamal.github.io/opensky/#demo)

1. Macen húzd az Openskyt a DMG-fájlból az **Applications** mappába. Windowson futtasd a `Setup.exe` fájlt. Linuxon telepítsd az eszközöket, majd kicsomagolás után futtasd a `./opensky` parancsot.
2. Fiók nélkül válaszd a **Skip for now** lehetőséget, írd be a `label Szia` parancsot, majd nyomj <kbd>Enter</kbd>-t.
3. A **Settings → Connection** menüben válaszd a ChatGPT-t, vagy adj meg API-kulcsot.
4. A **Permissions** lapon ellenőrizd a **Desktop control** (Macen **Accessibility**) és a **Screen capture** engedélyt. A **Microphone** csak hangvezérléshez kell. A felhőszolgáltatók képernyőképeket és hangot kaphatnak.

A 0.6.0 még nem támogat többnyelvű parancsokat. [Fordítsd le az Openskyt forráskódból](../../README.md#build-from-source), válaszd a magyart a **Settings → Connection → Language** menüben, és próbáld ki a `Görgess lefelé` parancsot. A beszédfelismerés a modelltől függ.

> A **Stop** lezárja a munkamenetet. Aktív globális gyorsbillentyűkkel az <kbd>Esc</kbd> kétszeri megnyomása egy másodpercen belül a sávot is elrejti.
