import { ipcMain } from 'electron';
import { VaultManager } from '../../vault/vaultManager';
import { GoogleDriveSync } from '../../sync/googleDrive';
import { AIService } from '../../ai/service';

const vaultManager = new VaultManager();
const googleDriveSync = new GoogleDriveSync();
const aiService = new AIService();

ipcMain.handle('get-notes', async (event) => {
    return await vaultManager.getAllNotes();
});

ipcMain.handle('save-note', async (event, note) => {
    return await vaultManager.saveNote(note);
});

ipcMain.handle('delete-note', async (event, noteId) => {
    return await vaultManager.deleteNote(noteId);
});

ipcMain.handle('sync-with-google-drive', async (event) => {
    return await googleDriveSync.syncNotes();
});

ipcMain.handle('generate-ai-response', async (event, input) => {
    return await aiService.generateResponse(input);
});