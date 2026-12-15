[← Języki](README.md) · [English](../../README.md)

# Opensky · Pierwsze kroki

Steruj komputerem głosem lub wpisuj polecenia. Opensky to eksperymentalna alternatywa z otwartym kodem źródłowym, inspirowana projektem [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Pobierz Opensky](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Obejrzyj demo (33 s)](https://saadkamal.github.io/opensky/#demo)

1. Na Macu otwórz plik DMG i przeciągnij Opensky do folderu **Applications**. W Windows uruchom `Setup.exe`. W Linuksie zainstaluj potrzebne narzędzia, rozpakuj archiwum i uruchom `./opensky`.
2. Bez konta wybierz **Skip for now**, wpisz `label Cześć` i naciśnij <kbd>Enter</kbd>. Zobaczysz powitanie.
3. W sekcji **Settings → Connection** wybierz ChatGPT lub wpisz klucz API.
4. W sekcji **Permissions** sprawdź uprawnienia **Desktop control** (na Macu **Accessibility**) i **Screen capture**. Włącz **Microphone** tylko do sterowania głosem. Usługi chmurowe mogą otrzymywać zrzuty ekranu i dźwięk z mikrofonu.

Wersja 0.6.0 nie obsługuje jeszcze poleceń wielojęzycznych. [Skompiluj Opensky z kodu źródłowego](../../README.md#build-from-source), w sekcji **Settings → Connection → Language** wybierz polski i wypróbuj `Przewiń w dół`. Rozpoznawanie mowy zależy od modelu.

> Przycisk **Stop** kończy sesję. Jeśli działają skróty globalne, dwukrotne naciśnięcie <kbd>Esc</kbd> w ciągu sekundy ukryje też pasek.
