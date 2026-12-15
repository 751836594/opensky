[← Jeziki](README.md) · [English](../../README.md)

# Opensky · Prvi koraki

Upravljaj računalnik z glasom ali s pisnimi ukazi. Opensky je poskusna odprtokodna alternativa, ki jo je navdihnil projekt [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Prenesi Opensky](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Oglej si predstavitev (33 s)](https://saadkamal.github.io/opensky/#demo)

1. Na Macu povleci Opensky iz datoteke DMG v mapo **Applications**. V sistemu Windows zaženi `Setup.exe`. V Linuxu namesti orodja, razširi arhiv in zaženi `./opensky`.
2. Brez računa izberi **Skip for now**, vpiši `label Živjo` in pritisni <kbd>Enter</kbd>. Prikaže se pozdrav.
3. V razdelku **Settings → Connection** izberi ChatGPT ali vnesi ključ API.
4. V razdelku **Permissions** preveri dovoljenji **Desktop control** (na Macu **Accessibility**) in **Screen capture**. **Microphone** potrebuješ le za glasovne ukaze. Storitve v oblaku lahko prejemajo posnetke zaslona in zvok.

Različica 0.6.0 še ne podpira večjezičnih ukazov. [Prevedi Opensky iz izvorne kode](../../README.md#build-from-source), v meniju **Settings → Connection → Language** izberi slovenščino in preizkusi `Pomakni se navzdol`. Prepoznavanje govora je odvisno od modela.

> **Stop** konča sejo. Če delujejo globalne bližnjice, z dvema pritiskoma na <kbd>Esc</kbd> v eni sekundi skriješ tudi vrstico.
