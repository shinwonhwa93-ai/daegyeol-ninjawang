<#
.SYNOPSIS
  대결 닌자냥 — 표준 1×N 스프라이트 시트 누끼·분리·발바닥 정렬 정규화 파이프라인
.DESCRIPTION
  순백 배경의 1행×N열(2프레임 또는 4프레임) AI 생성 시트를 입력받아:
  1) 외곽 Flood-Fill로 흰 배경 투명화 + 1px 흰 프린지 페더링
  2) X축 불투명 픽셀 투영(gap 탐지)으로 N개 프레임을 경계 잘림 없이 자동 분리
  3) 모든 프레임의 발바닥 기준선(bottom Y) 및 수평 중심(center X)을 정규화하여
     256×256 셀 기반 표준 1×N 투명 PNG 스트립으로 출력
#>
param(
    [Parameter(Mandatory=$true)][string]$InputPath,
    [Parameter(Mandatory=$true)][string]$OutputPath,
    [int]$Frames = 4,
    [int]$CellSize = 256,
    [double]$TargetFill = 0.84,
    [int]$BottomMargin = 10,
    [ValidateSet('bottom','center')][string]$AlignY = 'bottom'
)

Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile($InputPath)
$w = $src.Width
$h = $src.Height
$rgba = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$gInit = [System.Drawing.Graphics]::FromImage($rgba)
$gInit.DrawImage($src, 0, 0, $w, $h)
$gInit.Dispose()
$src.Dispose()

$rect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
$bd = $rgba.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$stride = $bd.Stride
$bytes = New-Object byte[] ($stride * $h)
[System.Runtime.InteropServices.Marshal]::Copy($bd.Scan0, $bytes, 0, $bytes.Length)

$visited = New-Object bool[] ($w * $h)
$q = New-Object 'System.Collections.Generic.Queue[int]'

function Enqueue-Bg([int]$px, [int]$py) {
    if ($px -lt 0 -or $px -ge $w -or $py -lt 0 -or $py -ge $h) { return }
    $idx = $py * $w + $px
    if ($visited[$idx]) { return }
    $off = $py * $stride + $px * 4
    $b = $bytes[$off]; $g = $bytes[$off + 1]; $r = $bytes[$off + 2]
    $maxC = [Math]::Max($r, [Math]::Max($g, $b))
    $minC = [Math]::Min($r, [Math]::Min($g, $b))
    if ($r -ge 225 -and $g -ge 225 -and $b -ge 225 -and ($maxC - $minC) -le 28) {
        $visited[$idx] = $true
        $q.Enqueue($idx)
    }
}

for ($x = 0; $x -lt $w; $x++) { Enqueue-Bg $x 0; Enqueue-Bg $x ($h - 1) }
for ($y = 0; $y -lt $h; $y++) { Enqueue-Bg 0 $y; Enqueue-Bg ($w - 1) $y }

while ($q.Count -gt 0) {
    $cur = $q.Dequeue()
    $cy = [int][Math]::Floor($cur / $w)
    $cx = $cur - $cy * $w
    $off = $cy * $stride + $cx * 4
    $bytes[$off + 3] = 0
    Enqueue-Bg ($cx + 1) $cy
    Enqueue-Bg ($cx - 1) $cy
    Enqueue-Bg $cx ($cy + 1)
    Enqueue-Bg $cx ($cy - 1)
}

# 내부 갇힌 순백 구멍(다리 사이·팔 사이)도 정리: 외곽 배경과 매우 유사한 순백 영역 체크
for ($y = 1; $y -lt ($h - 1); $y++) {
    for ($x = 1; $x -lt ($w - 1); $x++) {
        $idx = $y * $w + $x
        if (-not $visited[$idx]) {
            $off = $y * $stride + $x * 4
            $b = $bytes[$off]; $g = $bytes[$off + 1]; $r = $bytes[$off + 2]
            $adjBg = $visited[$idx - 1] -or $visited[$idx + 1] -or $visited[$idx - $w] -or $visited[$idx + $w]
            if ($adjBg -and $r -gt 192 -and $g -gt 192 -and $b -gt 192) {
                $lum = ($r + $g + $b) / 3.0
                $alpha = [int][Math]::Max(0, [Math]::Min(255, (242.0 - $lum) * 5.2))
                $bytes[$off + 3] = [byte]$alpha
            }
        }
    }
}

[System.Runtime.InteropServices.Marshal]::Copy($bytes, 0, $bd.Scan0, $bytes.Length)
$rgba.UnlockBits($bd)

# X축 불투명 픽셀 투영으로 N개 캐릭터 구간 탐지
$colCounts = New-Object int[] $w
for ($x = 0; $x -lt $w; $x++) {
    $cnt = 0
    for ($y = 0; $y -lt $h; $y++) {
        if ($bytes[$y * $stride + $x * 4 + 3] -gt 40) { $cnt++ }
    }
    $colCounts[$x] = $cnt
}

# 연속 구간(세그먼트) 추출
$segs = New-Object 'System.Collections.Generic.List[object]'
$inSeg = $false
$segStart = 0
for ($x = 0; $x -lt $w; $x++) {
    if ($colCounts[$x] -ge 3) {
        if (-not $inSeg) { $inSeg = $true; $segStart = $x }
    } else {
        if ($inSeg) {
            if (($x - $segStart) -ge [int]($w / ($Frames * 6))) {
                $segs.Add(@{ x0 = $segStart; x1 = ($x - 1) })
            }
            $inSeg = $false
        }
    }
}
if ($inSeg -and ($w - $segStart) -ge [int]($w / ($Frames * 6))) {
    $segs.Add(@{ x0 = $segStart; x1 = ($w - 1) })
}

# 세그먼트 수가 정확히 $Frames와 다르면 균등 분할 기반 보정(가장 얇은 골짜기 탐색)
$boxes = New-Object 'System.Collections.Generic.List[object]'
if ($segs.Count -eq $Frames) {
    foreach ($s in $segs) { $boxes.Add($s) }
} else {
    $cuts = New-Object int[] ($Frames + 1)
    $cuts[0] = 0
    $cuts[$Frames] = $w - 1
    for ($i = 1; $i -lt $Frames; $i++) {
        $ideal = [int][Math]::Round(($w * $i) / [double]$Frames)
        $searchR = [int][Math]::Max(8, [Math]::Round($w / ($Frames * 4)))
        $bestX = $ideal
        $bestVal = [int]::MaxValue
        for ($x = [Math]::Max(1, $ideal - $searchR); $x -le [Math]::Min($w - 2, $ideal + $searchR); $x++) {
            if ($colCounts[$x] -lt $bestVal) {
                $bestVal = $colCounts[$x]
                $bestX = $x
            }
        }
        $cuts[$i] = $bestX
    }
    for ($i = 0; $i -lt $Frames; $i++) {
        $boxes.Add(@{ x0 = $cuts[$i]; x1 = $cuts[$i + 1] })
    }
}

# 각 프레임의 정밀 바운딩 박스 계산
$frameRects = New-Object 'System.Collections.Generic.List[object]'
$maxH = 1
$maxW = 1
foreach ($bx in $boxes) {
    $minX = $bx.x1; $maxX = $bx.x0; $minY = $h; $maxY = 0
    for ($y = 0; $y -lt $h; $y++) {
        for ($x = $bx.x0; $x -le $bx.x1; $x++) {
            if ($bytes[$y * $stride + $x * 4 + 3] -gt 32) {
                if ($x -lt $minX) { $minX = $x }
                if ($x -gt $maxX) { $maxX = $x }
                if ($y -lt $minY) { $minY = $y }
                if ($y -gt $maxY) { $maxY = $y }
            }
        }
    }
    if ($maxX -lt $minX -or $maxY -lt $minY) {
        $minX = $bx.x0; $maxX = $bx.x1; $minY = 0; $maxY = $h - 1
    }
    $fw = $maxX - $minX + 1
    $fh = $maxY - $minY + 1
    if ($fw -gt $maxW) { $maxW = $fw }
    if ($fh -gt $maxH) { $maxH = $fh }
    $frameRects.Add(@{ x = $minX; y = $minY; w = $fw; h = $fh })
}

# 공통 스케일(전 프레임 일관된 신체 비율 유지!)로 1×N 표준 스트립 조립
$avail = [double]($CellSize - $BottomMargin * 2)
$scale = [Math]::Min(($CellSize * $TargetFill) / $maxW, $avail / $maxH)

$outDir = Split-Path -Parent $OutputPath
if ($outDir) { New-Item -ItemType Directory -Force -Path $outDir | Out-Null }

$strip = New-Object System.Drawing.Bitmap(($CellSize * $Frames), $CellSize, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$gOut = [System.Drawing.Graphics]::FromImage($strip)
$gOut.Clear([System.Drawing.Color]::Transparent)
$gOut.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$gOut.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$gOut.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

for ($i = 0; $i -lt $frameRects.Count; $i++) {
    $fr = $frameRects[$i]
    $dw = [int][Math]::Round($fr.w * $scale)
    $dh = [int][Math]::Round($fr.h * $scale)
    $dx = ($i * $CellSize) + [int][Math]::Round(($CellSize - $dw) / 2.0)
    $dy = if ($AlignY -eq 'center') {
        [int][Math]::Round(($CellSize - $dh) / 2.0)
    } else {
        $CellSize - $BottomMargin - $dh
    }
    $gOut.DrawImage(
        $rgba,
        (New-Object System.Drawing.Rectangle($dx, $dy, $dw, $dh)),
        (New-Object System.Drawing.Rectangle($fr.x, $fr.y, $fr.w, $fr.h)),
        [System.Drawing.GraphicsUnit]::Pixel
    )
}

$gOut.Dispose()
$rgba.Dispose()
$strip.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
$strip.Dispose()

Write-Output "OK: $OutputPath ($Frames frames, ${CellSize}x${CellSize}, segs=$($segs.Count))"
