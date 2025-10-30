import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
    const notes = [
        { id: 1, title: 'Note 1' },
        { id: 2, title: 'Note 2' },
        { id: 3, title: 'Note 3' },
    ];

    return (
        <div className="sidebar">
            <h2>Notizen</h2>
            <ul>
                {notes.map(note => (
                    <li key={note.id}>
                        <Link to={`/notes/${note.id}`}>{note.title}</Link>
                    </li>
                ))}
            </ul>
            <button className="new-note-button">Neue Notiz</button>
        </div>
    );
};

export default Sidebar;