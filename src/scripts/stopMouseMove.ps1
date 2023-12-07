# # Finde den Prozessnamen oder die PID des Electron-Prozesses
# $electronProcess = Get-Process -Name Electron

# if ($electronProcess -ne $null) {
#     # Beende den Electron-Prozess
#     Stop-Process -Name powershell
#     Write-Host "Electron-Prozess wurde beendet."
# } else {
#     Write-Host "Electron-Prozess nicht gefunden."
# }

echo "Stop"
Stop-Process -Name powershell