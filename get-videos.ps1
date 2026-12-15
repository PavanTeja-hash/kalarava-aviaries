# Kalarava: downloads 6 free HD bird videos from Pexels into raw\video
$dir = Join-Path $PSScriptRoot "raw\video"
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$v = @{
  "macaw-close"   = "https://videos.pexels.com/video-files/10041603/10041603-hd_1920_1080_24fps.mp4"
  "macaw-face"    = "https://videos.pexels.com/video-files/7722579/7722579-hd_1920_1080_25fps.mp4"
  "macaw-fly"     = "https://videos.pexels.com/video-files/30049204/12889658_1920_1080_60fps.mp4"
  "macaw-pair"    = "https://videos.pexels.com/video-files/12715038/12715038-hd_1080_2048_30fps.mp4"
  "macaw-red"     = "https://videos.pexels.com/video-files/12715044/12715044-hd_1080_2048_30fps.mp4"
  "macaw-orange"  = "https://videos.pexels.com/video-files/36057303/15291022_1080_1920_24fps.mp4"
}
$ProgressPreference = "SilentlyContinue"
foreach ($k in $v.Keys) {
  $out = Join-Path $dir "$k.mp4"
  try { Invoke-WebRequest -Uri $v[$k] -OutFile $out -UserAgent "Mozilla/5.0" -ErrorAction Stop; Write-Host "ok   $k" }
  catch { Write-Host "FAIL $k  $($_.Exception.Message)" }
}
