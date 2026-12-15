[← Lingue](README.md) · [English](../../README.md)

# Opensky · Primi passi

Controlla il computer a voce o per iscritto. Opensky è un’alternativa sperimentale open source ispirata a [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Scarica Opensky](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Guarda la demo (33 s)](https://saadkamal.github.io/opensky/#demo)

1. Su Mac, trascina Opensky dal DMG in **Applications**. Su Windows, avvia `Setup.exe`. Su Linux, installa gli strumenti necessari, estrai l’archivio ed esegui `./opensky`.
2. Per provare senza account, scegli **Skip for now**, scrivi `label Ciao` e premi <kbd>Enter</kbd>. Vedrai il saluto.
3. In **Settings → Connection** scegli ChatGPT o inserisci una chiave API.
4. In **Permissions** verifica **Desktop control** (**Accessibility** su Mac) e **Screen capture**. **Microphone** serve solo per i comandi vocali. I servizi cloud possono ricevere schermate e audio.

La versione 0.6.0 non include comandi multilingue. [Compila Opensky dal codice sorgente](../../README.md#build-from-source), scegli l’italiano in **Settings → Connection → Language** e prova `Scorri giù`. Il riconoscimento vocale dipende dal modello.

> **Stop** termina la sessione. Con le scorciatoie globali attive, due pressioni di <kbd>Esc</kbd> in un secondo nascondono anche la barra.
