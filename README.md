# Eclipse Realms

RPG medieval 2D offline para Android, jogado na horizontal.

## Gerar o APK
Envie este projeto ao GitHub. O Actions compila e publica o APK em Releases.
Local: `gradle :app:assembleDebug` (JDK 17, Gradle 8.9, Android SDK 34).

## Estrutura
- `app/src/main/assets/index.html`: o jogo (Canvas 2D)
- `app/src/main/java`: a casca Android (WebView)

## Pronto
Cinco reinos, cinco capitais, conversa com moradores, missões, contratos, chefes, lojas, ferreiros, clima, dia e noite, neblina, música gerada, save local.

## Falta
Criação de personagem, classes, árvore de habilidades, inventário com raridade, crafting, montarias, pets, masmorras, oceanos, conquistas, opções gráficas e multiplayer (exige servidor, contas e banco de dados).

A chave `app/debug.keystore` é apenas de teste.

## Imagens

![Alvora](docs/alvora.png)
![Lunaris](docs/lunaris.png)
