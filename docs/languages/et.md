[← Keeled](README.md) · [English](../../README.md)

# Opensky · Alustamine

Opensky abil saad arvutit juhtida nii hääle kui ka kirjalike käskudega. See on eksperimentaalne avatud lähtekoodiga alternatiiv, mis sai inspiratsiooni projektist [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Laadi alla](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Vaata tutvustust (33 s)](https://saadkamal.github.io/opensky/#demo)

1. Macis ava DMG-fail ja lohista Opensky kausta **Applications**. Windowsis käivita `Setup.exe`. Linuxis paigalda vajalikud tööriistad, paki arhiiv lahti ja käivita `./opensky`.
2. Kontota proovimiseks vali **Skip for now**, kirjuta `label Tere` ja vajuta klahvi <kbd>Enter</kbd>. Ekraanile ilmub korraks tervitus.
3. Vali menüüs **Settings → Connection** ChatGPT või sisesta API-võti.
4. Kontrolli jaotises **Permissions** õigusi **Desktop control** (Macis **Accessibility**) ja **Screen capture**. Valikut **Microphone** vajad ainult hääljuhtimiseks. Pilveteenused võivad saada ekraanipilte ja mikrofonist heli.

Versioon 0.6.0 ei toeta veel mitmekeelseid käske. [Kompileeri Opensky lähtekoodist](../../README.md#build-from-source), vali menüüs **Settings → Connection → Language** eesti keel ja proovi käsku `Keri alla`. Häälkäskude keeletugi sõltub mudelist.

> Nupp **Stop** lõpetab seansi. Kui süsteemiülesed kiirklahvid toimivad, peidab kaks vajutust klahvile <kbd>Esc</kbd> ühe sekundi jooksul ka käsuriba.
