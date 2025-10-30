#!/bin/bash

# Dieses Skript packt die Anwendung für die Veröffentlichung.

# Setze die Umgebungsvariable für die Build-Konfiguration
export NODE_ENV=production

# Installiere die Abhängigkeiten
npm install --production

# Baue die Anwendung
npm run build

# Verwende Electron Builder, um die Anwendung zu paketieren
npx electron-builder --config config/electron-builder.json

echo "Die Anwendung wurde erfolgreich gepackt."