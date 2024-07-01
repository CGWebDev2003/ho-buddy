"use strict";

const { app, BrowserWindow, screen } = require("electron");
const path = require("node:path");
const { exec } = require("child_process");

let splash;

app.on("ready", () => {
	const primaryDisplay = screen.getPrimaryDisplay();
    const { width, height } = primaryDisplay.workAreaSize;

    // Berechnen Sie die Position des Fensters
    const x = width - 400;
    const y = height - 650;

	const mainWindow = new BrowserWindow({
		width: 400,
        height: 650,
        show: false,
        x: x,
        y: y,
        alwaysOnTop: true,
        autoHideMenuBar: true,
        icon: path.join(__dirname, 'assets/Icon.png'),
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
            preload: path.join(__dirname, 'preload.js'),
        },
	});
	const splash = new BrowserWindow({
		width: 810,
		height: 610,
		icon: path.join(__dirname, 'assets/Icon.png'),
		frame: false,
		transparent: true,
		alwaysOnTop: true,
		webPreferences: {
			preload: path.join(__dirname, "preload.js"),
		},
	});
	splash.loadURL(`file://${__dirname}/splash.html`);
	mainWindow.loadURL(`file://${__dirname}/index.html`);

	const pos = mainWindow.getPosition();

	function splashScreen() {
		splash.destroy();
		mainWindow.show();
		mainWindow.focus();
	}

	setTimeout(splashScreen, 5100);
});

app.on("window-all-closed", () => {
	exec("Stop-Process -Name powershell.exe -Force");
	if (process.platform !== "darwin") app.quit();
	app.quit();
});
