[← Idiomas](README.md) · [English](../../README.md)

# Opensky · Primeiros passos

Controle o computador por voz ou texto. O Opensky é uma alternativa experimental de código aberto inspirada no [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Baixar](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Assistir à demonstração (33 s)](https://saadkamal.github.io/opensky/#demo)

1. No Mac, arraste o Opensky do DMG para **Applications**. No Windows, execute `Setup.exe`. No Linux, instale as ferramentas, extraia o arquivo e execute `./opensky`.
2. Sem conta, selecione **Skip for now**, digite `label Olá` e pressione <kbd>Enter</kbd>. A saudação aparecerá.
3. Em **Settings → Connection**, escolha o ChatGPT ou insira sua chave API.
4. Em **Permissions**, confira **Desktop control** (**Accessibility** no Mac) e **Screen capture**. **Microphone** é opcional. Serviços na nuvem podem receber capturas de tela e áudio.

A versão 0.6.0 não inclui comandos multilíngues. [Compile o Opensky a partir do código-fonte](../../README.md#build-from-source), escolha português do Brasil em **Settings → Connection → Language** e teste `Role para baixo`. O reconhecimento de voz depende do modelo.

> **Stop** encerra a sessão. Com atalhos globais, pressione <kbd>Esc</kbd> duas vezes num segundo para ocultar também a barra.
