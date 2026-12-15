[← Idiomas](README.md) · [English](../../README.md)

# Opensky · Primeiros passos

Controla o computador por voz ou texto. O Opensky é uma alternativa experimental de código aberto inspirada no [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Transferir](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Ver demonstração (33 s)](https://saadkamal.github.io/opensky/#demo)

1. No Mac, arrasta o Opensky do DMG para **Applications**. No Windows, executa `Setup.exe`. No Linux, instala as ferramentas, descomprime o ficheiro e executa `./opensky`.
2. Sem conta, escolhe **Skip for now**, escreve `label Olá` e prime <kbd>Enter</kbd>. Verás a saudação.
3. Em **Settings → Connection**, escolhe o ChatGPT ou introduz uma chave API.
4. Em **Permissions**, verifica **Desktop control** (**Accessibility** no Mac) e **Screen capture**. **Microphone** é opcional. Os serviços na nuvem podem receber capturas de ecrã e áudio.

A versão 0.6.0 não inclui comandos multilingues. [Compila o Opensky a partir do código-fonte](../../README.md#build-from-source), escolhe português em **Settings → Connection → Language** e experimenta `Desloca para baixo`. O reconhecimento de voz depende do modelo.

> **Stop** termina a sessão. Com atalhos globais ativos, prime <kbd>Esc</kbd> duas vezes num segundo para ocultar também a barra.
