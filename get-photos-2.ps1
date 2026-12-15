$ErrorActionPreference = "Continue"
$dir = Join-Path $PSScriptRoot "raw"
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$list = @(
  @("conure-orange", "https://images.unsplash.com/photo-1636960289970-fbf69d5044c1?w=2400&q=88&fm=jpg"),
  @("feather-blue", "https://images.unsplash.com/photo-1563788929376-dd67b6218eef?w=2400&q=88&fm=jpg"),
  @("feather-brown", "https://images.unsplash.com/photo-1757867909289-e598743be050?w=2400&q=88&fm=jpg"),
  @("feather-stripe", "https://images.unsplash.com/photo-1769527820185-0bda931602ba?w=2400&q=88&fm=jpg"),
  @("feather-white", "https://images.unsplash.com/photo-1780749848361-18a2d0a6de2a?w=2400&q=88&fm=jpg"),
  @("feather-white2", "https://images.unsplash.com/photo-1573655695613-004614d4366b?w=2400&q=88&fm=jpg"),
  @("green-fly1", "https://images.unsplash.com/photo-1638353246102-27412099154a?w=2400&q=88&fm=jpg"),
  @("green-fly2", "https://images.unsplash.com/photo-1605783767895-4a2934259f86?w=2400&q=88&fm=jpg"),
  @("green-fly3", "https://images.unsplash.com/photo-1761724339894-854a0e0d1ca7?w=2400&q=88&fm=jpg"),
  @("green-fly4", "https://images.unsplash.com/photo-1794738341754-90186bbcf25c?w=2400&q=88&fm=jpg"),
  @("green-fly5", "https://images.unsplash.com/photo-1645356975690-63e4d0fabb1e?w=2400&q=88&fm=jpg"),
  @("grey-red", "https://images.unsplash.com/photo-1762849282800-772b4027bbda?w=2400&q=88&fm=jpg"),
  @("grey-tail", "https://images.unsplash.com/photo-1793112234279-181fb8b594f5?w=2400&q=88&fm=jpg"),
  @("white-fly1", "https://images.unsplash.com/photo-1662726257839-82d7c83ce1be?w=2400&q=88&fm=jpg"),
  @("white-fly2", "https://images.unsplash.com/photo-1698409135463-a34e381db17b?w=2400&q=88&fm=jpg")
)
foreach ($p in $list) {
  $out = Join-Path $dir ($p[0] + ".jpg")
  if ((Test-Path $out) -and ((Get-Item $out).Length -gt 20000)) { Write-Host "skip" $p[0]; continue }
  try { Invoke-WebRequest -Uri $p[1] -OutFile $out -UserAgent "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" -UseBasicParsing; Write-Host "ok" $p[0] }
  catch { Write-Host "FAILED" $p[0] $_.Exception.Message }
}
Write-Host "Done"
