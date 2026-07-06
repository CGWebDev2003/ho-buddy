# HO-Buddy 🖱️

**Dein Buddy fürs Homeoffice.**

Der HO-Buddy ist eine kleine Desktop-App, die deine Maus in regelmäßigen
Abständen automatisch ein Stück bewegt. Dadurch bleibt der Rechner aktiv und
z. B. der Teams-Status auf „Verfügbar", ohne dass du selbst ständig die Maus
anfassen musst. Praktisch, wenn du kurz vom Schreibtisch weg musst, aber nicht
in den Abwesenheits-Modus fallen möchtest.

Die App ist mit **Electron** gebaut und steuert die Mausbewegung über
PowerShell-Skripte.

> ⚠️ **Hinweis:** HO-Buddy ist aktuell für **Windows** entwickelt. Die
> Mausbewegung basiert auf PowerShell (`.ps1`-Skripte) und funktioniert daher
> nur unter Windows.

---

## Funktionen

- 🖱️ Bewegt die Maus automatisch alle paar Sekunden ein Stück
- ▶️ Start-/Stop-Steuerung über die Oberfläche
- ⚙️ Einstellungen (u. a. Theme)
- 🖼️ Eigener Splashscreen beim Start
- 📌 Kompaktes Fenster, das immer im Vordergrund bleibt

---

## Voraussetzungen

Bevor du loslegst, brauchst du folgende Dinge auf deinem System:

- **Windows 10/11**
- **[Node.js](https://nodejs.org/)** (empfohlen: LTS-Version, inkl. npm)
- **[Visual Studio Code](https://code.visualstudio.com/)**
- **Git** (um das Projekt zu klonen)

Prüfen kannst du deine Node-/npm-Version im Terminal mit:

```bash
node -v
npm -v
```

---

## Installation & Start in VS Code

### 1. Projekt klonen

Öffne ein Terminal und klone das Repository:

```bash
git clone https://github.com/CGWebDev2003/ho-buddy.git
```

### 2. Projekt in VS Code öffnen

```bash
cd ho-buddy
code .
```

Alternativ in VS Code: **Datei → Ordner öffnen…** und den Ordner `ho-buddy`
auswählen.

### 3. Terminal in VS Code öffnen

Öffne das integrierte Terminal über das Menü **Terminal → Neues Terminal**
(oder mit der Tastenkombination `Strg` + `ö`).

### 4. Abhängigkeiten installieren

Installiere alle benötigten Pakete (u. a. Electron):

```bash
npm install
```

### 5. App starten

Starte die Electron-App mit:

```bash
npm start
```

Es öffnet sich zuerst ein Splashscreen und danach das HO-Buddy-Fenster.
Über den **Start-Button** startest du die automatische Mausbewegung, über den
**Stop-Button** beendest du sie wieder.

---

## Build (optional)

Wenn du eine ausführbare Windows-Datei (`.exe`) erstellen möchtest, kannst du
den Build-Prozess über `electron-builder` starten:

```bash
# Nur entpacktes Verzeichnis (zum Testen)
npm run pack

# Fertiges, verteilbares Paket
npm run dist
```

Die erzeugten Dateien landen anschließend im Ordner `dist/`.

---

## Projektstruktur

```
ho-buddy/
├── public/
│   └── settings.json         # Gespeicherte Einstellungen
├── src/
│   ├── assets/               # Icons & Splashscreen-Grafik
│   ├── components/           # CSS für Header & Einstellungen
│   ├── scripts/
│   │   ├── moveMouse.ps1      # PowerShell-Skript für die Mausbewegung
│   │   ├── stopMouseMove.ps1  # Stoppt die Mausbewegung
│   │   ├── startButton.js     # Start-Logik
│   │   ├── stopButton.js      # Stop-Logik
│   │   └── settings.js        # Einstellungs-Panel
│   ├── index.html            # Haupt-Oberfläche
│   ├── splash.html           # Splashscreen
│   ├── main.js               # Electron-Hauptprozess
│   └── preload.js            # Preload-Skript
├── package.json
└── README.md
```

---

## Lizenz

Dieses Projekt steht unter der [MIT-Lizenz](LICENSE).

## Autor

**Colin Grahm**
