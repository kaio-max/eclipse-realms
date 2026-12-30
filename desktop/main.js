// Janela do Eclipse Realms para Windows. Carrega o jogo web local, sem rede.
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function criarJanela() {
  const janela = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 640,
    minHeight: 360,
    backgroundColor: '#000000',
    title: 'Eclipse Realms',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  Menu.setApplicationMenu(null);
  janela.loadFile(path.join(__dirname, 'www', 'index.html'));
}

app.whenReady().then(criarJanela);
app.on('window-all-closed', () => app.quit());
