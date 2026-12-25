#!/usr/bin/env python3
"""Junta src/base.html (mundo, combate, gráficos) com src/rpg.js (sistemas) no jogo final."""
import base64
from pathlib import Path
r = Path(__file__).parent
jogo = (r/'src/base.html').read_text().replace('//@@MODULOS@@', (r/'src/rpg.js').read_text() + (r/'src/mundo.js').read_text() + (r/'src/mapas.js').read_text() + (r/'src/masmorra.js').read_text() + (r/'src/aventura.js').read_text() + (r/'src/mundiais.js').read_text() + (r/'src/conta.js').read_text() + (r/'src/historia.js').read_text())
for nome in ('capa','carregando'):
    jogo = jogo.replace('@@'+nome.upper()+'@@', 'data:image/jpeg;base64,'+base64.b64encode((r/f'src/img/{nome}.jpg').read_bytes()).decode())
(r/'dist').mkdir(exist_ok=True)
(r/'dist/eclipse-realms.html').write_text(jogo)
cabeca = ('<!doctype html>\n<html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no,viewport-fit=cover">\n'
          '<style>body{margin:0}[hidden]{display:none!important}</style>\n')
(r/'app/src/main/assets/index.html').write_text(cabeca + ''.join(l for l in jogo.splitlines(True) if 'fonts.googleapis' not in l))
