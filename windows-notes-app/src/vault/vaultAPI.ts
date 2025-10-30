import { Note } from '../types/index.d';

class VaultAPI {
    private notes: Note[] = [];

    constructor() {
        this.loadNotes();
    }

    private loadNotes(): void {
        // Logic to load notes from storage
    }

    public getNotes(): Note[] {
        return this.notes;
    }

    public addNote(note: Note): void {
        this.notes.push(note);
        this.saveNotes();
    }

    public updateNote(updatedNote: Note): void {
        const index = this.notes.findIndex(note => note.id === updatedNote.id);
        if (index !== -1) {
            this.notes[index] = updatedNote;
            this.saveNotes();
        }
    }

    public deleteNote(noteId: string): void {
        this.notes = this.notes.filter(note => note.id !== noteId);
        this.saveNotes();
    }

    private saveNotes(): void {
        // Logic to save notes to storage
    }
}

export default new VaultAPI();