[← Språk](README.md) · [English](../../README.md)

# Opensky · Kom igång

Styr datorn med rösten eller skriv kommandon. Opensky är ett experimentellt alternativ med öppen källkod, inspirerat av [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Ladda ner Opensky](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Se demonstrationen (33 sek.)](https://saadkamal.github.io/opensky/#demo)

1. Öppna DMG-filen på Mac och dra Opensky till **Applications**. Kör `Setup.exe` i Windows. På Linux installerar du verktygen, packar upp arkivet och kör `./opensky`.
2. Prova utan konto. Välj **Skip for now**, skriv `label Hej` och tryck på <kbd>Enter</kbd>. Hälsningen visas kort.
3. Välj ChatGPT under **Settings → Connection** eller ange en API-nyckel.
4. Kontrollera **Desktop control** (**Accessibility** på Mac) och **Screen capture** under **Permissions**. Tillåt **Microphone** enbart för röststyrning. Molntjänster kan ta emot skärmbilder och ljud från mikrofonen.

Version 0.6.0 har ännu inte stöd för flerspråkiga kommandon. [Bygg Opensky från källkoden](../../README.md#build-from-source), välj svenska under **Settings → Connection → Language** och prova `Rulla nedåt`. Språkstödet för röststyrning beror på modellen.

> **Stop** avslutar sessionen. Med globala kortkommandon döljer två tryck på <kbd>Esc</kbd> inom en sekund också kommandofältet.
