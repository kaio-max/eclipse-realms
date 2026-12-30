# Eclipse Realms — versão Windows

## Gerar o .exe (no Windows, com Node.js LTS instalado)

1. Abra o terminal nesta pasta (`desktop/`).
2. `npm install`
3. `npm run windows`
4. O executável portátil fica em `desktop/saida/`.

## Rodar sem gerar o .exe

`npm install` e depois `npm run iniciar`.

## O que é

O jogo web (`dist/eclipse-realms.html`) dentro de uma janela Electron. Não há rede: tudo roda local. O jogo não foi alterado.
Quando o jogo web mudar, rode `python3 ../build.py` antes de `npm run preparar`.
