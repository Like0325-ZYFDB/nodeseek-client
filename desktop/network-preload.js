const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('nsxNet', { get: () => ipcRenderer.invoke('net-get'), set: c => ipcRenderer.invoke('net-set', c) });
