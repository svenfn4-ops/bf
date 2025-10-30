import { Note } from '../types/index.d';
import { Storage } from './storage';

export class VaultManager {
    private notes: Note[];
    private storage: Storage;

    constructor() {
        this.storage = new Storage();
        this.notes = this.loadNotes();
    }

    private loadNotes(): Note[] {
        return this.storage.loadNotes();
    }

    public addNote(note: Note): void {
        this.notes.push(note);
        this.storage.saveNotes(this.notes);
    }

    public deleteNote(noteId: string): void {
        this.notes = this.notes.filter(note => note.id !== noteId);
        this.storage.saveNotes(this.notes);
    }

    public getNotes(): Note[] {
        return this.notes;
    }

    public updateNote(updatedNote: Note): void {
        const index = this.notes.findIndex(note => note.id === updatedNote.id);
        if (index !== -1) {
            this.notes[index] = updatedNote;
            this.storage.saveNotes(this.notes);
        }
    }
}