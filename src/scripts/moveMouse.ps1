Add-Type -AssemblyName System.Windows.Forms

while ($true)
{
  $Pos = [System.Windows.Forms.Cursor]::Position
  $x = ($pos.X % 500) + 1
  $y = ($pos.Y % 500) + 1
  [System.Windows.Forms.Cursor]::Position = New-Object System.Drawing.Point($x, $y)
  Start-Sleep -Seconds 2
}

# Add-Type -AssemblyName System.Windows.Forms

# while ($true)
# {
#     $screenWidth = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds.Width
#     $screenHeight = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds.Height
    
#     # Neuen X- und Y-Wert berechnen, um den Cursor auf die linke Hälfte zu begrenzen
#     $x = [math]::Min([System.Windows.Forms.Cursor]::Position.X, $screenWidth / 2)
#     $y = [System.Windows.Forms.Cursor]::Position.Y

#     [System.Windows.Forms.Cursor]::Position = New-Object System.Drawing.Point($x, $y)
    
#     Start-Sleep -Seconds 2
# }