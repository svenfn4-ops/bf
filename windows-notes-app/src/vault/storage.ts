import { Note } from '../types/index.d';
import { VaultManager } from './vaultManager';

export class Storage {
    private vaultManager: VaultManager;

    constructor(vaultManager: VaultManager) {
        this.vaultManager = vaultManager;
    }

    async saveNote(note: Note): Promise<void> {
        const notes = await this.vaultManager.getNotes();
        notes.push(note);
        await this.vaultManager.saveNotes(notes);
    }

    async getNotes(): Promise<Note[]> {
        return await this.vaultManager.getNotes();
    }

    async deleteNote(noteId: string): Promise<void> {
        const notes = await this.vaultManager.getNotes();
        const updatedNotes = notes.filter(note => note.id !== noteId);
        await this.vaultManager.saveNotes(updatedNotes);
    }

    async updateNote(updatedNote: Note): Promise<void> {
        const notes = await this.vaultManager.getNotes();
        const noteIndex = notes.findIndex(note => note.id === updatedNote.id);
        if (noteIndex !== -1) {
            notes[noteIndex] = updatedNote;
            await this.vaultManager.saveNotes(notes);
        }
    }
}