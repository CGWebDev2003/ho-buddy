const { exec } = require("child_process");

stopButton.addEventListener("click", () => {
	exec(
		'powershell.exe -ExecutionPolicy Bypass -File "C:\\xampp\\htdocs\\ho-buddy\\src\\scripts\\stopMouseMove.ps1"',
		(error, stdout, stderr) => {
			if (error) {
				console.error(`Fehler beim Ausführen des Skripts: ${error}`);
				console.error(`Fehlerausgabe: ${stderr}`);
				return;
			}
			console.log(`Skriptausgabe: ${stdout}`);
		}
	);
});
