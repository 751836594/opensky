[← Jezici](README.md) · [English](../../README.md)

# Opensky · Prvi koraci

Upravljaj računalom glasom ili pisanim naredbama. Opensky je eksperimentalna alternativa otvorenog koda nadahnuta projektom [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Preuzmi Opensky](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Pogledaj demonstraciju (33 s)](https://saadkamal.github.io/opensky/#demo)

1. Na Macu otvori DMG datoteku i povuci Opensky u mapu **Applications**. Na Windowsima pokreni `Setup.exe`. Na Linuxu instaliraj potrebne alate, raspakiraj arhivu i pokreni `./opensky`.
2. Za probu bez računa odaberi **Skip for now**, upiši `label Bok` i pritisni <kbd>Enter</kbd>. Nakratko ćeš vidjeti pozdrav.
3. U izborniku **Settings → Connection** odaberi ChatGPT ili unesi API ključ.
4. U odjeljku **Permissions** provjeri **Desktop control** (na Macu **Accessibility**) i **Screen capture**. **Microphone** je potreban samo za glasovne naredbe. Usluge u oblaku mogu primati snimke zaslona i zvuk.

Verzija 0.6.0 još ne podržava višejezične naredbe. [Izgradi Opensky iz izvornog koda](../../README.md#build-from-source), u izborniku **Settings → Connection → Language** odaberi hrvatski i isprobaj `Pomakni se dolje`. Podrška za glasovne naredbe ovisi o modelu.

> **Stop** završava sesiju. Uz globalne prečace dva pritiska na <kbd>Esc</kbd> unutar sekunde skrivaju i traku.
