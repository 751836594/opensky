[← Kielet](README.md) · [English](../../README.md)

# Opensky · Näin pääset alkuun

Ohjaa tietokonettasi puheella tai kirjoittamalla. Opensky on kokeellinen avoimen lähdekoodin vaihtoehto, jonka esikuvana on [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Lataa Opensky](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Katso esittely (33 s)](https://saadkamal.github.io/opensky/#demo)

1. Avaa Macissa DMG-tiedosto ja vedä Opensky kansioon **Applications**. Suorita Windowsissa `Setup.exe`. Asenna Linuxissa tarvittavat työkalut, pura paketti ja suorita `./opensky`.
2. Kokeile ilman tiliä. Valitse **Skip for now**, kirjoita `label Hei` ja paina <kbd>Enter</kbd>. Tervehdys näkyy hetken näytöllä.
3. Valitse kohdassa **Settings → Connection** ChatGPT tai anna API-avain.
4. Tarkista kohdasta **Permissions** oikeudet **Desktop control** (Macissa **Accessibility**) ja **Screen capture**. Salli **Microphone** vain puheohjausta varten. Pilvipalvelut voivat vastaanottaa kuvakaappauksia ja mikrofonin ääntä.

Versio 0.6.0 ei vielä tue monikielisiä komentoja. [Käännä Opensky lähdekoodista](../../README.md#build-from-source), valitse kohdasta **Settings → Connection → Language** suomi ja kokeile komentoa `Vieritä alas`. Puheohjauksen kielituki riippuu mallista.

> **Stop** päättää istunnon. Jos järjestelmänlaajuiset pikanäppäimet toimivat, voit samalla piilottaa komentopalkin painamalla <kbd>Esc</kbd> kahdesti sekunnin sisällä.
