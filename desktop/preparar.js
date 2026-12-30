// Copia o jogo web gerado (dist/eclipse-realms.html) para desktop/www/index.html.
// Não altera o jogo: só copia o arquivo que o build.py já produziu.
const fs = require('fs');
const path = require('path');
const origem = path.join(__dirname, '..', 'dist', 'eclipse-realms.html');
const destino = path.join(__dirname, 'www', 'index.html');
if (!fs.existsSync(origem)) {
  console.error('dist/eclipse-realms.html não existe. Rode python3 build.py antes.');
  process.exit(1);
}
fs.mkdirSync(path.dirname(destino), { recursive: true });
fs.copyFileSync(origem, destino);
console.log('jogo copiado para', destino);
