[← Sprog](README.md) · [English](../../README.md)

# Opensky · Kom godt i gang

Styr computeren med stemmen eller tekst. Opensky er et eksperimentelt open source-alternativ inspireret af [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Hent Opensky](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Se demoen (33 sek.)](https://saadkamal.github.io/opensky/#demo)

1. Åbn DMG-filen på Mac, og træk Opensky til **Applications**. Kør `Setup.exe` på Windows. På Linux skal du installere værktøjerne, pakke arkivet ud og køre `./opensky`.
2. Prøv uden en konto. Vælg **Skip for now**, skriv `label Hej`, og tryk på <kbd>Enter</kbd>. Hilsenen vises kort.
3. Vælg ChatGPT under **Settings → Connection**, eller indtast en API-nøgle.
4. Tjek **Desktop control** (**Accessibility** på Mac) og **Screen capture** under **Permissions**. Tillad kun **Microphone** til stemmestyring. Cloudtjenester kan modtage skærmbilleder og lyd fra mikrofonen.

Version 0.6.0 understøtter endnu ikke kommandoer på flere sprog. [Byg Opensky fra kildekoden](../../README.md#build-from-source), vælg dansk under **Settings → Connection → Language**, og prøv `Rul ned`. Sprogvalget til stemmestyring afhænger af modellen.

> **Stop** afslutter sessionen. Med globale genveje skjuler to tryk på <kbd>Esc</kbd> inden for ét sekund også bjælken.
