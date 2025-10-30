import fs from 'fs';
import path from 'path';

// Funktion zum Erstellen eines Verzeichnisses, falls es nicht existiert
export const createDirectoryIfNotExists = (dirPath: string): void => {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
};

// Funktion zum Lesen einer Datei
export const readFile = (filePath: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                reject(err);
            } else {
                resolve(data);
            }
        });
    });
};

// Funktion zum Schreiben in eine Datei
export const writeFile = (filePath: string, data: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        fs.writeFile(filePath, data, 'utf8', (err) => {
            if (err) {
                reject(err);
            } else {
                resolve();
            }
        });
    });
};

// Funktion zum Löschen einer Datei
export const deleteFile = (filePath: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        fs.unlink(filePath, (err) => {
            if (err) {
                reject(err);
            } else {
                resolve();
            }
        });
    });
};

// Funktion zum Überprüfen, ob eine Datei existiert
export const fileExists = (filePath: string): boolean => {
    return fs.existsSync(filePath);
};

// Funktion zum Erhalten des Dateinamens ohne Erweiterung
export const getFileNameWithoutExtension = (filePath: string): string => {
    return path.basename(filePath, path.extname(filePath));
};