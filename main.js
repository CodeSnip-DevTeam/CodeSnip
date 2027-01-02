const { app, BrowserWindow, globalShortcut, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

const MAX_BACKUP_SIZE_BYTES = 20 * 1024 * 1024;
const MAX_BACKUP_SNIPPETS = 10000;

function isValidSnippetBackup(data) {
    if (Array.isArray(data)) {
        return isValidSnippetList(data);
    }
    if (!data || typeof data !== 'object' || Array.isArray(data) ||
        data.version !== 1 || !isValidSnippetList(data.snippets)) return false;
    if (data.categories !== undefined && !isValidCategoryList(data.categories)) return false;
    if (data.settings !== undefined && (!data.settings || typeof data.settings !== 'object' || Array.isArray(data.settings))) return false;
    if (data.notes !== undefined && typeof data.notes !== 'string') return false;
    if (data.customBackground !== undefined && data.customBackground !== '' &&
        (typeof data.customBackground !== 'string' ||
            !/^data:image\/(?:png|jpeg|webp|avif);base64,[A-Za-z0-9+/]+={0,2}$/.test(data.customBackground) ||
            data.customBackground.length > 1536 * 1024)) return false;
    return true;
}

function isValidCategoryList(categories) {
    if (!Array.isArray(categories)) return false;
    const ids = new Set();
    return categories.every(category => {
        if (!category || typeof category !== 'object' || Array.isArray(category) ||
            typeof category.id !== 'string' || !category.id.trim() || ids.has(category.id) ||
            !category.name || typeof category.name !== 'object' || Array.isArray(category.name) ||
            Object.values(category.name).some(name => typeof name !== 'string') ||
            (category.icon !== undefined && typeof category.icon !== 'string')) return false;
        ids.add(category.id);
        return true;
    });
}

function isValidSnippetList(data) {
    if (!Array.isArray(data) || data.length > MAX_BACKUP_SNIPPETS) return false;
    const ids = new Set();
    return data.every(snippet => {
        if (!snippet || typeof snippet !== 'object' || Array.isArray(snippet) ||
            typeof snippet.id !== 'string' || !snippet.id.trim() || ids.has(snippet.id) ||
            typeof snippet.title !== 'string' || typeof snippet.category !== 'string' ||
            typeof snippet.code !== 'string' ||
            (snippet.isFavorite !== undefined && typeof snippet.isFavorite !== 'boolean')) return false;
        ids.add(snippet.id);
        return true;
    });
}

function createWindow() {
    const isMac = process.platform === 'darwin';

    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        icon: path.join(__dirname, process.platform === 'win32' ? 'icon.ico' : 'icon.png'),
        frame: isMac,
        titleBarStyle: isMac ? 'hiddenInset' : 'default',
        trafficLightPosition: isMac ? { x: 18, y: 18 } : undefined,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true
        }
    });

    mainWindow.setMenu(null);
    mainWindow.loadFile(path.join(__dirname, 'index.html'));
    mainWindow.webContents.on('did-fail-load', (_event, errorCode, errorDescription) => {
        console.error(`CodeSnip could not load index.html: ${errorCode} ${errorDescription}`);
    });

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

// Pencere Buton Kontrolleri
function isMainWindowEvent(event) {
    return mainWindow && event.sender === mainWindow.webContents;
}

ipcMain.on('window-minimize', (event) => {
    if (!isMainWindowEvent(event)) return;
    if (mainWindow) mainWindow.minimize();
});

ipcMain.on('window-maximize', (event) => {
    if (!isMainWindowEvent(event)) return;
    if (mainWindow) {
        if (mainWindow.isMaximized()) {
            mainWindow.unmaximize();
        } else {
            mainWindow.maximize();
        }
    }
});

ipcMain.on('window-close', (event) => {
    if (!isMainWindowEvent(event)) return;
    if (mainWindow) mainWindow.close();
});

// 💾 JSON Dışa Aktarma (Export) Handleri
ipcMain.handle('export-data', async (event, dataString) => {
    if (!isMainWindowEvent(event)) return { success: false, message: 'İstek geçersiz.' };
    if (typeof dataString !== 'string' || Buffer.byteLength(dataString, 'utf-8') > MAX_BACKUP_SIZE_BYTES) {
        return { success: false, message: 'Yedek dosyası boyutu geçersiz veya çok büyük.' };
    }
    const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, {
        title: 'CodeSnip Verilerini Yedekle',
        defaultPath: path.join(app.getPath('downloads'), 'codesnip_backup_26Q4.json'),
        filters: [
            { name: 'JSON Dosyası', extensions: ['json'] }
        ]
    });

    if (canceled || !filePath) {
        return { success: false, canceled: true };
    }

    try {
        JSON.parse(dataString);
        await fs.promises.writeFile(filePath, dataString, 'utf-8');
        return { success: true, message: 'Veriler başarıyla yedeklendi!' };
    } catch (error) {
        console.error('CodeSnip could not export the backup:', error);
        return { success: false, message: `Hata oluştu: ${error.message}` };
    }
});

// 📂 EKSİK OLAN KISIM EKLENDİ: JSON İçe Aktarma (Import) Handleri
ipcMain.handle('import-data', async (event) => {
    if (!isMainWindowEvent(event)) return { success: false, message: 'İstek geçersiz.' };
    try {
        const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
            title: 'CodeSnip Yedeği Seçin',
            properties: ['openFile'],
            filters: [
                { name: 'JSON Dosyaları', extensions: ['json'] },
                { name: 'Tüm Dosyalar', extensions: ['*'] }
            ]
        });

        if (canceled || filePaths.length === 0) {
            return { success: false, canceled: true };
        }

        const filePath = filePaths[0];
        const fileStats = await fs.promises.stat(filePath);
        if (!fileStats.isFile()) {
            return { success: false, message: 'Seçilen dosya okunabilir bir dosya değil.' };
        }
        if (fileStats.size > MAX_BACKUP_SIZE_BYTES) {
            return { success: false, message: 'Yedek dosyası 20 MB sınırını aşıyor.' };
        }

        const rawData = await fs.promises.readFile(filePath, 'utf-8');
        const parsedData = JSON.parse(rawData);

        if (!isValidSnippetBackup(parsedData)) {
            return { success: false, message: 'Yedek dosyasının yapısı geçersiz. CodeSnip kod kartı yedeği seçin.' };
        }

        return { success: true, data: JSON.stringify(parsedData) };
    } catch (error) {
        console.error('CodeSnip could not import the selected backup:', error);
        return { success: false, message: 'Seçilen dosya geçerli bir JSON yedeği değil veya okunamadı!' };
    }
});

// Uygulama Başlatma Alanı
app.whenReady().then(() => {
    createWindow();

    const shortcutRegistered = globalShortcut.register('CommandOrControl+Shift+S', () => {
        if (mainWindow) {
            if (mainWindow.isMinimized()) mainWindow.restore();
            mainWindow.show();
            mainWindow.focus();

            mainWindow.webContents.send('global-spotlight-trigger');
        }
    });
    if (!shortcutRegistered) {
        console.warn('CodeSnip could not register the global Spotlight shortcut.');
    }

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

app.on('will-quit', () => {
    globalShortcut.unregisterAll();
});
