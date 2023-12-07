'use strict';

const { app, BrowserWindow } = require("electron");
const path = require("node:path");
const { exec } = require("child_process");

let splash;

app.on("ready", () => {
	const { width, height } =
		require("electron").screen.getPrimaryDisplay().workAreaSize;
	

	const mainWindow = new BrowserWindow({
		width: width / 2,
		height: height,
		show: false,
		x: width/2,
		y: 0,
		alwaysOnTop: true,
		autoHideMenuBar: true,
		// icon: __dirname + '/assets/icon.png',
		webPreferences: {
			nodeIntegration: true,
			contextIsolation: false,
			preload: path.join(__dirname, "preload.js"),
		},
	});
	// const teamsWindow = new BrowserWindow({
	// 	width: width / 2,
	// 	height: height,
	// 	x: 0,
	// 	y: 0,
	// 	show: false,
	// 	autoHideMenuBar: true,
	// 	webPreferences: {
	// 		nodeIntegration: true,
	// 		preload: path.join(__dirname, "preload.js"),
	// 	},
	// });
	const splash = new BrowserWindow({
		width: 810,
		height: 610,
		frame: false,
		transparent: true,
		alwaysOnTop: true,
		webPreferences: {
			preload: path.join(__dirname, "preload.js"),
		},
	});
	splash.loadURL(`file://${__dirname}/splash.html`);
	mainWindow.loadURL(`file://${__dirname}/index.html`);
	// teamsWindow.loadURL(`file://${__dirname}/teams.html`);

	const pos = mainWindow.getPosition();

	function splashScreen() {
		splash.destroy();
		mainWindow.show();
		// teamsWindow.show();
		mainWindow.focus();
		mainWindow.webContents.openDevTools();

		exec('powershell.exe -ExecutionPolicy Bypass -File "C:\\xampp\\htdocs\\ho-buddy\\src\\scripts\\startTeams.ps1"', (error, stdout, stderr) => {
			if (error) {
				console.error(`Fehler beim Ausführen des Skripts: ${error}`);
				console.error(`Fehlerausgabe: ${stderr}`);
				return;
			}
			console.log(`Skriptausgabe: ${stdout}`);
		});
	}

	setTimeout(splashScreen, 5100);
});

app.on("window-all-closed", () => {
	if (process.platform !== "darwin") app.quit();
});
