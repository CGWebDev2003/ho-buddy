const { app, BrowserWindow } = require("electron");
const path = require("node:path");

let splash;

app.on("ready", () => {
	mainWindow = new BrowserWindow({
		width: 1920,
		height: 1080,
		show: false,
		autoHideMenuBar: true,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        }
	});
	splash = new BrowserWindow({
		width: 810,
		height: 610,
		frame: false,
        transparent: true,
		alwaysOnTop: true,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        }
	});
	splash.loadURL(`file://${__dirname}/splash.html`);
    mainWindow.loadURL(`file://${__dirname}/index.html`);

	function splashScreen() {
		splash.destroy();
		mainWindow.show();
	}

	setTimeout(splashScreen, 5000);
});

app.on("window-all-closed", () => {
	if (process.platform !== "darwin") app.quit();
});
