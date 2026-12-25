# Eclipse Realms

RPG medieval 2D offline para Android, jogado na horizontal.

## Versão 9.0

- Capitais muradas, com torres, bairros e o palácio no centro.
- Acampamentos de bandidos e construções abandonadas em cada reino.
- Missão secreta das dez cartas (4% de chance) e missão divina com cinco provas, o Mestre Anzo e o Despertar.

## Versão 8.0

- Tela inicial com conta Google (seletor de contas do Android), Opções e Jogar.
- Etiquetas DEV, TESTER e OG.
- Masmorras com mais salas, salas secretas, espinhos, jatos de fogo e dardos; monstros com o dobro da vida do jogador.
- Guildas (três do mundo e a sua), missões diárias, semanais e especiais, loja, sede e classificação.
- Segredos: baús e passagens ocultas, santuários, cachoeiras, ilhas, mecanismos, estátuas, eremitas e mapas rasgados.
- Cinco chefes mundiais com fases e ataques próprios.

### Próxima atualização
Em `src/conta.js`, mudar `OG_ATIVO` para `false`. Para adicionar testadores, incluir o resumo do e-mail em `TESTERS`.

## Gerar o APK
Envie este projeto ao GitHub. O Actions compila e publica o APK em Releases.
Local: `gradle :app:assembleDebug` (JDK 17, Gradle 8.9, Android SDK 34).

## Estrutura
- `src/base.html`: mundo, combate, gráficos, clima e música
- `src/mapas.js`: os cinco mapas, vilas, portos, passagens e viagem
- `src/masmorra.js`: 10 masmorras de 100 andares com chefe a cada 10
- `src/mundo.js`: elementos, bestiário, conquistas, reputação, montaria, pets, pesca e culinária
- `src/rpg.js`: classes, habilidades, inventário, menus, missões diárias, cavernas, eventos e escolhas
- `build.py`: junta tudo e gera `app/src/main/assets/index.html` (rode antes de enviar)
- `app/src/main/java`: a casca Android (WebView)

## Pronto
Cinco mapas separados (300 × 220 cada), viagem por barco e passagem com missões, 10 povoados extras, criação de personagem, 10 classes com 3 habilidades ativas, 3 passivas e 2 especializações, atributos, equipamentos com 5 raridades, criação de itens, missões principais, secundárias e diárias, 3 escolhas na história com finais diferentes, 5 cavernas com guardiões, ruínas secretas, eventos aleatórios, clima, dia e noite, save local.

## Falta
Raids, guildas com classificação, casa própria, encantamentos avançados, sprites e sprites desenhados em pixel art e multiplayer (exige servidor, contas e banco de dados).

A chave `app/debug.keystore` é apenas de teste.

## Imagens

![Alvora](docs/alvora.png)
![Caverna](docs/lunaris.png)
![Porto de Alvora](docs/porto.png)
![Masmorra](docs/masmorra.png)
