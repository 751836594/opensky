[← Језици](README.md) · [English](../../README.md)

# Opensky · Први кораци

Управљај рачунаром гласом или писаним командама. Opensky је експериментална алтернатива отвореног кода инспирисана пројектом [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Преузми](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [Погледај демо (33 с)](https://saadkamal.github.io/opensky/#demo)

1. На Mac рачунару превуци Opensky из DMG датотеке у фасциклу **Applications**. На Windows-у покрени `Setup.exe`. На Linux-у инсталирај потребне алате, распакуј архиву и покрени `./opensky`.
2. За пробу без налога изабери **Skip for now**, унеси `label Здраво` и притисни <kbd>Enter</kbd>. Видећеш поздрав.
3. У менију **Settings → Connection** изабери ChatGPT или унеси API кључ.
4. У одељку **Permissions** провери **Desktop control** (на Mac рачунару **Accessibility**) и **Screen capture**. **Microphone** је потребан само за гласовне команде. Услуге у облаку могу да примају снимке екрана и звук.

Верзија 0.6.0 још не подржава вишејезичне команде. [Компајлирај Opensky из изворног кода](../../README.md#build-from-source), у менију **Settings → Connection → Language** изабери српски и испробај `Помери се надоле`. Препознавање говора зависи од модела.

> Дугме **Stop** завршава сесију. Уз глобалне пречице два притиска на <kbd>Esc</kbd> у секунди сакривају и траку.
