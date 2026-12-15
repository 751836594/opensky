[← Språk](README.md) · [English](../../README.md)

# Opensky · Kom i gang

Styr datamaskinen med stemmen eller skriv kommandoer. Opensky er et eksperimentelt alternativ med åpen kildekode, inspirert av [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Last ned Opensky](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Se demoen (33 sek.)](https://saadkamal.github.io/opensky/#demo)

1. Åpne DMG-filen på Mac og dra Opensky til **Applications**. Kjør `Setup.exe` på Windows. På Linux må du installere verktøyene, pakke ut arkivet og kjøre `./opensky`.
2. Prøv uten konto. Velg **Skip for now**, skriv `label Hei` og trykk på <kbd>Enter</kbd>. Hilsenen vises kort.
3. Velg ChatGPT under **Settings → Connection** eller skriv inn en API-nøkkel.
4. Sjekk **Desktop control** (**Accessibility** på Mac) og **Screen capture** under **Permissions**. Du trenger bare **Microphone** til talestyring. Skytjenester kan motta skjermbilder og lyd fra mikrofonen.

Versjon 0.6.0 støtter ennå ikke kommandoer på flere språk. [Bygg Opensky fra kildekoden](../../README.md#build-from-source), velg norsk bokmål under **Settings → Connection → Language** og prøv `Rull ned`. Språkstøtten for talestyring avhenger av modellen.

> **Stop** avslutter økten. Med globale hurtigtaster skjuler to trykk på <kbd>Esc</kbd> innen ett sekund også linjen.
