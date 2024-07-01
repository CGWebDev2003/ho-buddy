"use strict";

const { app, BrowserWindow } = require("electron");
const path = require("node:path");
const { exec } = require("child_process");

let splash;

app.on("ready", () => {
	// const { width, height } =
	// 	require("electron").screen.getPrimaryDisplay().workAreaSize;

	const mainWindow = new BrowserWindow({
		// width: width / 2,
		// height: height,
		width: 400,
		height: 650,
		show: false,
		// x: width / 2,
		x: 0,
		y: 0,
		alwaysOnTop: true,
		autoHideMenuBar: true,
		icon: "assets/Icon.png",
		webPreferences: {
			nodeIntegration: true,
			contextIsolation: false,
			preload: path.join(__dirname, "preload.js"),
		},
	});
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
