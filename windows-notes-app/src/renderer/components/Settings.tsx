import React, { useState } from 'react';

const Settings: React.FC = () => {
    const [theme, setTheme] = useState('light');
    const [syncEnabled, setSyncEnabled] = useState(false);
    const [vaultPath, setVaultPath] = useState('');

    const handleThemeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setTheme(event.target.value);
    };

    const handleSyncToggle = () => {
        setSyncEnabled(!syncEnabled);
    };

    const handleVaultPathChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setVaultPath(event.target.value);
    };

    const saveSettings = () => {
        // Logic to save settings (e.g., to local storage or a config file)
        console.log('Settings saved:', { theme, syncEnabled, vaultPath });
    };

    return (
        <div className="settings">
            <h2>Settings</h2>
            <div>
                <label htmlFor="theme">Theme:</label>
                <select id="theme" value={theme} onChange={handleThemeChange}>
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                </select>
            </div>
            <div>
                <label>
                    <input type="checkbox" checked={syncEnabled} onChange={handleSyncToggle} />
                    Enable Google Drive Sync
                </label>
            </div>
            <div>
                <label htmlFor="vaultPath">Vault Path:</label>
                <input
                    type="text"
                    id="vaultPath"
                    value={vaultPath}
                    onChange={handleVaultPathChange}
                />
            </div>
            <button onClick={saveSettings}>Save Settings</button>
        </div>
    );
};

export default Settings;