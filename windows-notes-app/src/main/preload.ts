import { contextBridge, ipcRenderer } from 'electron';

// Expose methods to the renderer process
contextBridge.exposeInMainWorld('api', {
    // Method to save a note
    saveNote: (note) => ipcRenderer.invoke('save-note', note),
    // Method to load notes
    loadNotes: () => ipcRenderer.invoke('load-notes'),
    // Method to sync with Google Drive
    syncWithGoogleDrive: () => ipcRenderer.invoke('sync-google-drive'),
    // Method to interact with AI core
    interactWithAI: (input) => ipcRenderer.invoke('interact-ai', input),
});