[← Idiomes](README.md) · [English](../../README.md)

# Opensky · Primers passos

Controla l’escriptori amb la veu o per escrit. L’Opensky és una alternativa experimental de codi obert inspirada en [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Baixa l’Opensky](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Mira la demostració (33 s)](https://saadkamal.github.io/opensky/#demo)

1. Al Mac, arrossega l’Opensky del DMG a **Applications**. Al Windows, executa `Setup.exe`. Al Linux, instal·la les eines, descomprimeix l’arxiu i executa `./opensky`.
2. Sense compte, tria **Skip for now**, escriu `label Hola` i prem <kbd>Enter</kbd>. Veuràs la salutació.
3. A **Settings → Connection**, tria ChatGPT o introdueix una clau d’API.
4. A **Permissions**, comprova **Desktop control** (**Accessibility** al Mac) i **Screen capture**. **Microphone** és opcional. Els serveis al núvol poden rebre captures de pantalla i àudio.

La versió 0.6.0 encara no inclou ordres multilingües. [Compila l’Opensky des del codi font](../../README.md#build-from-source), tria el català a **Settings → Connection → Language** i prova `Desplaça’t cap avall`. El reconeixement de veu depèn del model.

> **Stop** acaba la sessió. Amb dreceres globals, prem <kbd>Esc</kbd> dos cops en un segon per amagar també la barra.
