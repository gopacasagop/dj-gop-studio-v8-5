const { contextBridge } = require('electron');
const { pathToFileURL } = require('url');

contextBridge.exposeInMainWorld('gopStudio', {
  isElectron: true,
  platform: process.platform,
  toFileUrl: (filePath) => {
    try {
      return pathToFileURL(filePath).href;
    } catch (_) {
      return null;
    }
  }
});
