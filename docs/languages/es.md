[← Idiomas](README.md) · [English](../../README.md)

# Opensky · Primeros pasos

Controla el escritorio por voz o por escrito. Opensky es una alternativa experimental de código abierto inspirada en [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Descargar](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Ver demo (33 s)](https://saadkamal.github.io/opensky/#demo)

1. En Mac, arrastra Opensky del DMG a **Applications**. En Windows, ejecuta `Setup.exe`. En Linux, instala las herramientas, descomprime el archivo y ejecuta `./opensky`.
2. Sin cuenta, elige **Skip for now**, escribe `label Hola` y pulsa <kbd>Enter</kbd>. Verás el saludo.
3. En **Settings → Connection**, elige ChatGPT o introduce tu clave API.
4. En **Permissions**, revisa **Desktop control** (**Accessibility** en Mac) y **Screen capture**. **Microphone** es opcional. Los servicios en la nube pueden recibir capturas de pantalla y audio.

La versión 0.6.0 aún no incluye comandos multilingües. [Compila Opensky desde el código fuente](../../README.md#build-from-source), selecciona español en **Settings → Connection → Language** y prueba `Desplázate hacia abajo`. El reconocimiento de voz depende del modelo.

> **Stop** termina la sesión. Con atajos globales, dos pulsaciones de <kbd>Esc</kbd> en un segundo también ocultan la barra.
