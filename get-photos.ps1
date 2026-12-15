$ErrorActionPreference = "Continue"
$dir = Join-Path $PSScriptRoot "raw"
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$list = @(
  @("caique-1", "https://images.unsplash.com/photo-1711655778781-605663a03c3b?w=2400&q=88&fm=jpg"),
  @("cockatoo-1", "https://images.unsplash.com/photo-1700821086704-c9f1ef254a40?w=2400&q=88&fm=jpg"),
  @("cockatoo-2", "https://images.unsplash.com/photo-1754139531394-09fd38137cd3?w=2400&q=88&fm=jpg"),
  @("cockatoo-3", "https://images.unsplash.com/photo-1782729849348-2a06c5c00027?w=2400&q=88&fm=jpg"),
  @("cockatoo-dark", "https://images.unsplash.com/photo-1698283411974-cf3acfda231f?w=2400&q=88&fm=jpg"),
  @("cockatoo-fly", "https://images.unsplash.com/photo-1693821873714-7fb922971258?w=2400&q=88&fm=jpg"),
  @("cockatoo-sky1", "https://images.unsplash.com/photo-1782729849393-21a2d5c0d51b?w=2400&q=88&fm=jpg"),
  @("cockatoo-sky2", "https://images.unsplash.com/photo-1783595737255-848c61ca828c?w=2400&q=88&fm=jpg"),
  @("flock-fly", "https://images.unsplash.com/photo-1470167494176-c2e966a4eb3d?w=2400&q=88&fm=jpg"),
  @("galah-1", "https://images.unsplash.com/photo-1758150774251-2c8720a50e6d?w=2400&q=88&fm=jpg"),
  @("galah-2", "https://images.unsplash.com/photo-1758150774236-c6cdda51723c?w=2400&q=88&fm=jpg"),
  @("galah-3", "https://images.unsplash.com/photo-1752654228172-ee2ea516ad18?w=2400&q=88&fm=jpg"),
  @("galah-4", "https://images.unsplash.com/photo-1755068292313-9468f82105cc?w=2400&q=88&fm=jpg"),
  @("gcc-1", "https://images.unsplash.com/photo-1785454735800-de6c00d49646?w=2400&q=88&fm=jpg"),
  @("gcc-2", "https://images.unsplash.com/photo-1602828905106-2675521d810f?w=2400&q=88&fm=jpg"),
  @("gcc-3", "https://images.unsplash.com/photo-1699721867681-b8e75189ca88?w=2400&q=88&fm=jpg"),
  @("grey-1", "https://images.unsplash.com/photo-1751905206462-101e79c265c0?w=2400&q=88&fm=jpg"),
  @("grey-2", "https://images.unsplash.com/photo-1606501491472-ec5dba8fbc76?w=2400&q=88&fm=jpg"),
  @("grey-3", "https://images.unsplash.com/photo-1630245431354-f0d205ab2edf?w=2400&q=88&fm=jpg"),
  @("grey-4", "https://images.unsplash.com/photo-1666710075225-b9cda00fc30c?w=2400&q=88&fm=jpg"),
  @("macaw-bg-2", "https://images.unsplash.com/photo-1562380161-23fa5878281a?w=2400&q=88&fm=jpg"),
  @("macaw-bg-3", "https://images.unsplash.com/photo-1504579264001-833438f93df2?w=2400&q=88&fm=jpg"),
  @("macaw-bg-4", "https://images.unsplash.com/photo-1612024782955-49fae79e42bb?w=2400&q=88&fm=jpg"),
  @("macaw-bg-branch", "https://images.unsplash.com/photo-1585946190076-cbc9abe48e07?w=2400&q=88&fm=jpg"),
  @("macaw-bg-branch2", "https://images.unsplash.com/photo-1615302228648-a45be8a886f0?w=2400&q=88&fm=jpg"),
  @("macaw-bg-fly1", "https://images.unsplash.com/photo-1758120014477-9224bf0319ac?w=2400&q=88&fm=jpg"),
  @("macaw-bg-fly2", "https://images.unsplash.com/photo-1653760538531-753f76fbad56?w=2400&q=88&fm=jpg"),
  @("macaw-bg-fly3", "https://images.unsplash.com/photo-1654181927141-559534ed04c4?w=2400&q=88&fm=jpg"),
  @("macaw-bg-pair-fly", "https://images.unsplash.com/photo-1774130695288-b2d6466d7e82?w=2400&q=88&fm=jpg"),
  @("macaw-bg-profile", "https://images.unsplash.com/photo-1786675311385-c03265c45a42?w=2400&q=88&fm=jpg"),
  @("macaw-mates", "https://images.unsplash.com/photo-1651666622958-751f77d8e27a?w=2400&q=88&fm=jpg"),
  @("monk-1", "https://images.unsplash.com/photo-1581339932336-a7c0b628d3da?w=2400&q=88&fm=jpg"),
  @("scarlet-1", "https://images.unsplash.com/photo-1551189013-03cf5bc1c73c?w=2400&q=88&fm=jpg"),
  @("scarlet-fly2", "https://images.unsplash.com/photo-1664545141018-c70ca9e78a76?w=2400&q=88&fm=jpg"),
  @("scarlet-wings", "https://images.unsplash.com/photo-1745248132555-1a1f7417ce87?w=2400&q=88&fm=jpg"),
  @("small-wings", "https://images.unsplash.com/photo-1769922927538-63335591723c?w=2400&q=88&fm=jpg"),
  @("sun-1", "https://images.unsplash.com/photo-1550539153-796e3d18b47f?w=2400&q=88&fm=jpg"),
  @("sun-2", "https://images.unsplash.com/photo-1786037443541-7551e7fef76e?w=2400&q=88&fm=jpg"),
  @("sun-4", "https://images.unsplash.com/photo-1690622740486-1ddbf083e1d1?w=2400&q=88&fm=jpg"),
  @("sun-pair", "https://images.unsplash.com/photo-1771413105794-f15d1e9ed6c7?w=2400&q=88&fm=jpg")
)
foreach ($p in $list) {
  $out = Join-Path $dir ($p[0] + ".jpg")
  if ((Test-Path $out) -and ((Get-Item $out).Length -gt 20000)) { Write-Host "skip" $p[0]; continue }
  try { Invoke-WebRequest -Uri $p[1] -OutFile $out -UserAgent "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" -UseBasicParsing; Write-Host "ok" $p[0] }
  catch { Write-Host "FAILED" $p[0] $_.Exception.Message }
}
Write-Host "Done:" (Get-ChildItem $dir).Count "photos"
