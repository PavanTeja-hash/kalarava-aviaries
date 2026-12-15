$dir = Join-Path $PSScriptRoot "raw"
Invoke-WebRequest -Uri "https://images.unsplash.com/photo-1504579264001-833438f93df2?q=95&fm=jpg" -OutFile (Join-Path $dir "macaw-eye-orig.jpg") -UserAgent "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0" -UseBasicParsing
Write-Host "Done" (Get-Item (Join-Path $dir "macaw-eye-orig.jpg")).Length
