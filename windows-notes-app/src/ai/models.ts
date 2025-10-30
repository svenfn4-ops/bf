export interface Note {
    id: string;
    title: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface User {
    id: string;
    name: string;
    email: string;
}

export interface AIResponse {
    prompt: string;
    response: string;
    timestamp: Date;
}

export interface Vault {
    notes: Note[];
    user: User;
}

export interface SyncStatus {
    lastSynced: Date;
    isSyncing: boolean;
}