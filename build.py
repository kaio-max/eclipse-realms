#!/usr/bin/env python3
"""Junta src/base.html (mundo, combate, gráficos) com src/rpg.js (sistemas) no jogo final."""
import base64, re, subprocess, shutil
from pathlib import Path
r = Path(__file__).parent
jogo = (r/'src/base.html').read_text().replace('//@@MODULOS@@', (r/'src/rpg.js').read_text() + (r/'src/mundo.js').read_text() + (r/'src/mapas.js').read_text() + (r/'src/masmorra.js').read_text() + (r/'src/aventura.js').read_text() + (r/'src/mundiais.js').read_text() + (r/'src/conta.js').read_text() + (r/'src/historia.js').read_text() + (r/'src/novidades.js').read_text())
def inlinar(nome):
    for ext, mime in (('.jpg', 'image/jpeg'), ('.png', 'image/png')):
        p = r/f'src/img/{nome}{ext}'
        if p.exists():
            return 'data:'+mime+';base64,'+base64.b64encode(p.read_bytes()).decode()
    raise FileNotFoundError(nome)
NOMES_IMG = (['capa', 'carregando', 'minerio'] + [f'muro_{k}_{t}' for k in ('campos','neve','deserto','brasa','luna') for t in ('horiz','torre')]
             + ['tx_grama1','tx_grama2','tx_terra1','tx_pedra_tan','tx_pedra_cinza','tx_agua','arv_verde','arv_luna','casa1','ruina1','castelo1',
                'casa2','loja1','ferraria1','estalagem1','alquimia1','guilda1','poco1'])
for nome in NOMES_IMG:
    jogo = jogo.replace('@@'+nome.upper()+'@@', inlinar(nome))
jogo = jogo.replace('@@MUSICA@@', 'data:audio/ogg;base64,'+base64.b64encode((r/'src/audio/piano.ogg').read_bytes()).decode())

# minifica/ofusca o script final (dificulta cópia/leitura casual do código distribuído;
# o fonte continua legível em src/ para o nosso próprio desenvolvimento)
def ofuscar(html):
    m = re.search(r'(<script>)(.*)(</script>)', html, re.S)
    if not m or not shutil.which('npx'):
        return html
    try:
        out = subprocess.run(['npx', '--yes', 'terser', '--compress', '--mangle', '--mangle-props', 'regex=/^_priv_/'],
                             input=m.group(2), capture_output=True, text=True, timeout=120)
        if out.returncode == 0 and out.stdout.strip():
            return html[:m.start()] + m.group(1) + out.stdout + m.group(3) + html[m.end():]
    except Exception:
        pass
    return html
(r/'dist').mkdir(exist_ok=True)
(r/'dist/eclipse-realms.html').write_text(jogo)
cabeca = ('<!doctype html>\n<html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no,viewport-fit=cover">\n'
          '<style>body{margin:0}[hidden]{display:none!important}</style>\n')
jogo_apk = ofuscar(jogo)
(r/'app/src/main/assets/index.html').write_text(cabeca + ''.join(l for l in jogo_apk.splitlines(True) if 'fonts.googleapis' not in l))
