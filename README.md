# Eclipse Realms

RPG medieval 2D offline para Android, jogado na horizontal.

## Gerar o APK
Envie este projeto ao GitHub. O Actions compila e publica o APK em Releases.
Local: `gradle :app:assembleDebug` (JDK 17, Gradle 8.9, Android SDK 34).

## Estrutura
- `src/base.html`: mundo, combate, gráficos, clima e música
- `src/rpg.js`: classes, habilidades, inventário, menus, missões diárias, cavernas, eventos e escolhas
- `build.py`: junta os dois e gera `app/src/main/assets/index.html` (rode antes de enviar)
- `app/src/main/java`: a casca Android (WebView)

## Pronto
Cinco reinos, criação de personagem, 8 classes com 3 habilidades ativas, 3 passivas e 2 especializações, atributos, equipamentos com 5 raridades, criação de itens, missões principais, secundárias e diárias, 3 escolhas na história com finais diferentes, 5 cavernas com guardiões, ruínas secretas, eventos aleatórios, clima, dia e noite, save local.

## Falta
Montarias, pets, oceanos, raids, guildas, conquistas, animações e sprites desenhados em pixel art e multiplayer (exige servidor, contas e banco de dados).

A chave `app/debug.keystore` é apenas de teste.

## Imagens

![Alvora](docs/alvora.png)
![Caverna](docs/lunaris.png)
