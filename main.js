const { app, BrowserWindow, ipcMain, Menu, session, nativeImage, shell } = require('electron');
const path = require('path');
const fs = require('fs');

app.commandLine.appendSwitch('disable-blink-features', 'AutomationControlled');

// Configurações de Identidade do App
app.name = 'Navegador Bryx';
app.setName('Navegador Bryx');

if (process.platform === 'win32') {
  if (process.defaultApp && process.argv.length >= 2) {
    app.setAppUserModelId(path.resolve(process.argv[1]));
  } else {
    app.setAppUserModelId('com.bryx.browser');
  }
}

console.log('BRYX BROWSER STARTING...');
console.log('Log Time:', new Date().toLocaleString());
console.log('------------------------------------------');

let mainWindow;

ipcMain.handle('capture-window', async () => {
  if (!mainWindow) return null;
  const image = await mainWindow.capturePage();
  return image.toDataURL();
});
const userDataPath = app.getPath('userData');
const configPath = path.join(userDataPath, 'bryx-config.json');

function loadConfig() {
  console.log('Loading config from:', configPath);
  try {
    if (fs.existsSync(configPath)) {
      const data = fs.readFileSync(configPath, 'utf8');
      console.log('Config file found and read.');
      return JSON.parse(data);
    }
    console.log('Config file not found, using defaults.');
  } catch (e) {
    console.error('Error loading config:', e.message);
  }
  return {};
}

function saveConfig(data) {
  try {
    fs.writeFileSync(configPath, JSON.stringify(data, null, 2));
    console.log('Config saved successfully.');
  } catch (e) {
    console.error('Error saving config:', e.message);
  }
}

function createWindow() {
  console.log('Creating main window...');
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 800,
    minHeight: 600,
    frame: false,
    title: "Bryx",
    icon: path.join(__dirname, 'icon.png'),
    backgroundColor: '#12101e',
    show: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webviewTag: true,
    },
  });

  mainWindow.loadFile('index.html').catch(err => {
    console.error('FAILED TO LOAD index.html:', err);
  });

  // Autorizar permissões (Geolocalização, Notificações, etc)
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    const allowedPermissions = ['geolocation', 'notifications', 'media'];
    if (allowedPermissions.includes(permission)) {
      callback(true); // Autoriza automaticamente
    } else {
      callback(false);
    }
  });

  mainWindow.once('ready-to-show', () => {
    console.log('Window ready to show. Displaying now.');
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

ipcMain.handle('load-config', () => loadConfig());
ipcMain.handle('save-config', (e, data) => { saveConfig(data); return true; });
ipcMain.handle('minimize', () => mainWindow.minimize());
ipcMain.handle('maximize', () => {
  if (mainWindow.isMaximized()) mainWindow.unmaximize();
  else mainWindow.maximize();
});
ipcMain.handle('close', () => {
  console.log('--- FECHAMENTO SOLICITADO PELO RENDERIZADOR ---');
  mainWindow.close();
});
ipcMain.handle('download-url', (e, url) => {
  if (mainWindow) mainWindow.webContents.downloadURL(url);
});
ipcMain.handle('open-in-folder', (e, filePath) => {
  if (filePath && fs.existsSync(filePath)) {
    shell.showItemInFolder(filePath);
  }
});

app.whenReady().then(() => {
  console.log('Electron app is ready.');
  Menu.setApplicationMenu(null);
  session.defaultSession.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36");

  session.defaultSession.on('will-download', (event, item, webContents) => {
    const downloadInfo = {
      id: Date.now(),
      name: item.getFilename(),
      url: item.getURL(),
      size: (item.getTotalBytes() / 1024 / 1024).toFixed(2) + ' MB',
      status: 'Iniciando',
      received: 0,
      total: item.getTotalBytes(),
      path: item.getSavePath()
    };

    item.on('updated', (event, state) => {
      if (state === 'interrupted') {
        downloadInfo.status = 'Interrompido';
      } else if (state === 'progressing') {
        if (!downloadInfo.started) {
          downloadInfo.started = true;
          mainWindow.webContents.send('download-started', downloadInfo);
        }
        
        if (item.isPaused()) {
          downloadInfo.status = 'Pausado';
        } else {
          const received = item.getReceivedBytes();
          const total = item.getTotalBytes();
          const progress = total > 0 ? (received / total * 100).toFixed(0) : 0;
          downloadInfo.status = `Baixando (${progress}%)`;
          downloadInfo.received = received;
        }
      }
      if (downloadInfo.started) {
        mainWindow.webContents.send('download-updated', downloadInfo);
      }
    });

    item.once('done', (event, state) => {
      if (state === 'completed') {
        downloadInfo.status = 'Concluído';
        downloadInfo.path = item.getSavePath();
      } else {
        downloadInfo.status = `Falhou: ${state}`;
      }
      if (downloadInfo.started) {
        mainWindow.webContents.send('download-done', downloadInfo);
      }
    });
  });

  createWindow();
});

app.on('window-all-closed', () => {
  console.log('All windows closed. Quitting.');
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
