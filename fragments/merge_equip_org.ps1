$ErrorActionPreference = "Stop"
$base = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = Split-Path -Parent $base

$h = [System.IO.File]::ReadAllText((Join-Path $base "equip_org_head.html"), [System.Text.UTF8Encoding]::new($false))
$me = [System.IO.File]::ReadAllText((Join-Path $base "equip_org_main_engine.html"), [System.Text.UTF8Encoding]::new($false))
$sibRaw = [System.IO.File]::ReadAllText((Join-Path $root "_equip_org_siblings.txt"), [System.Text.UTF8Encoding]::new($false))
$sibLines = $sibRaw -split "`r?`n"
$sibBlock = ($sibLines | Where-Object { $_ -notmatch '^\s*<!--' }) -join "`n"
$tc = [System.IO.File]::ReadAllText((Join-Path $base "equip_org_tree_close.html"), [System.Text.UTF8Encoding]::new($false))
$d = [System.IO.File]::ReadAllText((Join-Path $base "equip_org_detail.html"), [System.Text.UTF8Encoding]::new($false))

$newPage = $h + "`n" + $me + "`n" + $sibBlock + $tc + $d

$idxPath = Join-Path $root "index.html"
$c = [System.IO.File]::ReadAllText($idxPath, [System.Text.UTF8Encoding]::new($false))
$startMarker = "        <!-- 设备机构维护（初版：占位列表） -->"
$endMarker = "        <div id=`"page-placeholder`""
$i0 = $c.IndexOf($startMarker)
$i1 = $c.IndexOf($endMarker)
if ($i0 -lt 0 -or $i1 -lt 0 -or $i1 -le $i0) { throw "markers not found" }
$c2 = $c.Substring(0, $i0) + $newPage + "`n`n" + $c.Substring($i1)
[System.IO.File]::WriteAllText($idxPath, $c2, [System.Text.UTF8Encoding]::new($false))
Write-Output "OK"
