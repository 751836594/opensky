[← Limbi](README.md) · [English](../../README.md)

# Opensky · Primii pași

Controlează calculatorul prin comenzi vocale sau scrise. Opensky este o alternativă experimentală cu sursă deschisă, inspirată de [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Descarcă](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Vezi demonstrația (33 s)](https://saadkamal.github.io/opensky/#demo)

1. Pe Mac, deschide fișierul DMG și trage Opensky în **Applications**. Pe Windows, rulează `Setup.exe`. Pe Linux, instalează instrumentele, dezarhivează fișierul și rulează `./opensky`.
2. Pentru a încerca fără cont, alege **Skip for now**, scrie `label Salut` și apasă <kbd>Enter</kbd>. Vei vedea salutul pe ecran.
3. În **Settings → Connection** alege ChatGPT sau introdu o cheie API.
4. În **Permissions** verifică **Desktop control** (**Accessibility** pe Mac) și **Screen capture**. Activează **Microphone** doar pentru comenzi vocale. Serviciile cloud pot primi capturi de ecran și sunet.

Versiunea 0.6.0 încă nu include comenzi multilingve. [Compilează Opensky din codul sursă](../../README.md#build-from-source), alege româna în **Settings → Connection → Language** și încearcă `Derulează în jos`. Recunoașterea vocală depinde de model.

> **Stop** încheie sesiunea. Dacă funcționează scurtăturile globale, apasă <kbd>Esc</kbd> de două ori într-o secundă pentru a ascunde și bara.
