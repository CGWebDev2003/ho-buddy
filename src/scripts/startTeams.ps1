Set-Location ($ENV:USERPROFILE + '\AppData\Local\Microsoft\Teams')
$gewuenschteBreite = [math]::floor([System.Windows.Forms.Screen]::PrimaryScreen.Bounds.Width / 2)
Start-Process -File "$($env:USERProfile)\AppData\Local\Microsoft\Teams\Update.exe" -ArgumentList '--processStart "Teams.exe"', "--window-position=0,0", "--window-size=$gewuenschteBreite,$($null)"

echo "Teams has been started :)"