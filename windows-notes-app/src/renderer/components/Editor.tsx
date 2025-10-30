import React, { useState } from 'react';
import './Editor.css';

const Editor: React.FC = () => {
    const [noteContent, setNoteContent] = useState<string>('');

    const handleContentChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setNoteContent(event.target.value);
    };

    const saveNote = () => {
        // Logik zum Speichern der Notiz
        console.log('Notiz gespeichert:', noteContent);
    };

    return (
        <div className="editor">
            <textarea
                value={noteContent}
                onChange={handleContentChange}
                placeholder="Schreibe deine Notiz hier..."
                className="editor-textarea"
            />
            <button onClick={saveNote} className="editor-save-button">
                Notiz speichern
            </button>
        </div>
    );
};

export default Editor;