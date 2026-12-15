[← Jezici](README.md) · [English](../../README.md)

# Opensky · Prvi koraci

Upravljaj računarom glasom ili pisanim komandama. Opensky je eksperimentalna alternativa otvorenog koda inspirisana projektom [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Preuzmi](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Pogledaj demo (33 s)](https://saadkamal.github.io/opensky/#demo)

1. Na Mac računaru prevuci Opensky iz DMG datoteke u fasciklu **Applications**. Na Windowsu pokreni `Setup.exe`. Na Linuxu instaliraj potrebne alate, raspakuj arhivu i pokreni `./opensky`.
2. Za probu bez naloga izaberi **Skip for now**, unesi `label Zdravo` i pritisni <kbd>Enter</kbd>. Videćeš pozdrav.
3. U meniju **Settings → Connection** izaberi ChatGPT ili unesi API ključ.
4. U odeljku **Permissions** proveri **Desktop control** (na Mac računaru **Accessibility**) i **Screen capture**. **Microphone** je potreban samo za glasovne komande. Usluge u oblaku mogu da primaju snimke ekrana i zvuk.

Verzija 0.6.0 još ne podržava višejezične komande. [Kompajliraj Opensky iz izvornog koda](../../README.md#build-from-source), u meniju **Settings → Connection → Language** izaberi srpski (latinica) i isprobaj `Pomeri se nadole`. Prepoznavanje govora zavisi od modela.

> Dugme **Stop** završava sesiju. Uz globalne prečice dva pritiska na <kbd>Esc</kbd> u sekundi sakrivaju i traku.
