import React from 'react';
import Editor from './components/Editor';
import Sidebar from './components/Sidebar';
import Settings from './components/Settings';
import './styles/global.css';

const App: React.FC = () => {
    return (
        <div className="app-container">
            <Sidebar />
            <main className="main-content">
                <Editor />
            </main>
            <Settings />
        </div>
    );
};

export default App;