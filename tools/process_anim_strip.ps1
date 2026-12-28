<#
.SYNOPSIS
  대결 닌자냥 — 초고속 표준 1×N 스프라이트 시트 누끼·2D 연결요소 분리·발바닥 정렬 정규화 파이프라인
.DESCRIPTION
  순백 배경의 1행×N열(2프레임 또는 4프레임) AI 생성 시트를 입력받아:
  1) 외곽 Flood-Fill로 흰 배경 투명화 + 1px 흰 프린지 페더링
  2) 2D 연결 요소(Connected Components) 분석으로 목도·꼬리·무기가 수평 겹침되어도
     단 1픽셀도 잘리지 않게 N개 프레임을 정밀 분리 (부득이하게 픽셀 접촉 시 X축 골짜기 폴백)
  3) 모든 프레임의 발바닥 기준선(bottom Y) 및 수평 중심(center X)을 공통 스케일로 정규화하여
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

if (-not ('AnimStripProcessorV2' -as [type])) {
    Add-Type -ReferencedAssemblies 'System.Drawing' -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.IO;
using System.Runtime.InteropServices;

public static class AnimStripProcessorV2
{
    private class CompInfo
    {
        public int Id;
        public int Area;
        public int MinX = int.MaxValue, MaxX = -1, MinY = int.MaxValue, MaxY = -1;
        public double SumX;
        public double Cx { get { return Area > 0 ? SumX / Area : 0; } }
    }

    public static string Process(string inputPath, string outputPath, int frames, int cellSize, double targetFill, int bottomMargin, string alignY)
    {
        Bitmap rgba;
        int w, h;
        using (var src = new Bitmap(inputPath))
        {
            w = src.Width;
            h = src.Height;
            rgba = new Bitmap(w, h, PixelFormat.Format32bppArgb);
            using (var g = Graphics.FromImage(rgba))
            {
                g.DrawImage(src, 0, 0, w, h);
            }
        }

        try
        {
            var rect = new Rectangle(0, 0, w, h);
            var bd = rgba.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
            int stride = bd.Stride;
            byte[] bytes = new byte[stride * h];
            Marshal.Copy(bd.Scan0, bytes, 0, bytes.Length);

            // 1. 외곽 Flood-Fill 흰 배경 투명화
            bool[] visited = new bool[w * h];
            int[] q = new int[w * h];
            int qHead = 0, qTail = 0;

            Action<int, int> enqueueBg = (px, py) =>
            {
                if (px < 0 || px >= w || py < 0 || py >= h) return;
                int idx = py * w + px;
                if (visited[idx]) return;
                int off = py * stride + px * 4;
                byte b = bytes[off], g = bytes[off + 1], r = bytes[off + 2];
                byte maxC = Math.Max(r, Math.Max(g, b));
                byte minC = Math.Min(r, Math.Min(g, b));
                if (r >= 225 && g >= 225 && b >= 225 && (maxC - minC) <= 28)
                {
                    visited[idx] = true;
                    q[qTail++] = idx;
                }
            };

            for (int x = 0; x < w; x++) { enqueueBg(x, 0); enqueueBg(x, h - 1); }
            for (int y = 0; y < h; y++) { enqueueBg(0, y); enqueueBg(w - 1, y); }

            while (qHead < qTail)
            {
                int cur = q[qHead++];
                int cy = cur / w;
                int cx = cur - cy * w;
                bytes[cy * stride + cx * 4 + 3] = 0;
                enqueueBg(cx + 1, cy);
                enqueueBg(cx - 1, cy);
                enqueueBg(cx, cy + 1);
                enqueueBg(cx, cy - 1);
            }

            // 1px 경계 흰 프린지 페더링
            for (int y = 1; y < h - 1; y++)
            {
                for (int x = 1; x < w - 1; x++)
                {
                    int idx = y * w + x;
                    if (!visited[idx])
                    {
                        bool adj = visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w];
                        if (adj)
                        {
                            int off = y * stride + x * 4;
                            byte b = bytes[off], g = bytes[off + 1], r = bytes[off + 2];
                            if (r > 192 && g > 192 && b > 192)
                            {
                                double lum = (r + g + b) / 3.0;
                                int alpha = (int)Math.Max(0, Math.Min(255, (242.0 - lum) * 5.2));
                                bytes[off + 3] = (byte)alpha;
                            }
                        }
                    }
                }
            }

            // 2. 2D 연결 요소(Connected Components) 분석
            int[] labels = new int[w * h];
            var comps = new List<CompInfo>();
            int nextLabel = 0;
            int[] cq = new int[w * h];

            for (int y = 0; y < h; y++)
            {
                for (int x = 0; x < w; x++)
                {
                    int idx = y * w + x;
                    if (labels[idx] != 0) continue;
                    if (bytes[y * stride + x * 4 + 3] <= 32) continue;

                    nextLabel++;
                    var ci = new CompInfo { Id = nextLabel };
                    int ch = 0, ct = 0;
                    labels[idx] = nextLabel;
                    cq[ct++] = idx;

                    while (ch < ct)
                    {
                        int cur = cq[ch++];
                        int cy = cur / w;
                        int cx = cur - cy * w;
                        ci.Area++;
                        ci.SumX += cx;
                        if (cx < ci.MinX) ci.MinX = cx;
                        if (cx > ci.MaxX) ci.MaxX = cx;
                        if (cy < ci.MinY) ci.MinY = cy;
                        if (cy > ci.MaxY) ci.MaxY = cy;

                        for (int dy = -1; dy <= 1; dy++)
                        {
                            int ny = cy + dy;
                            if (ny < 0 || ny >= h) continue;
                            for (int dx = -1; dx <= 1; dx++)
                            {
                                if (dx == 0 && dy == 0) continue;
                                int nx = cx + dx;
                                if (nx < 0 || nx >= w) continue;
                                int nidx = ny * w + nx;
                                if (labels[nidx] == 0 && bytes[ny * stride + nx * 4 + 3] > 32)
                                {
                                    labels[nidx] = nextLabel;
                                    cq[ct++] = nidx;
                                }
                            }
                        }
                    }
                    comps.Add(ci);
                }
            }

            // 면적 순 정렬해 메인 몸체 후보 선택
            var sortedByArea = new List<CompInfo>(comps);
            sortedByArea.Sort((a, b) => b.Area.CompareTo(a.Area));

            bool use2dSplit = false;
            var mainBodies = new List<CompInfo>();
            if (sortedByArea.Count >= frames)
            {
                int largest = sortedByArea[0].Area;
                for (int i = 0; i < frames; i++)
                {
                    if (sortedByArea[i].Area >= largest * 0.25)
                        mainBodies.Add(sortedByArea[i]);
                }
                if (mainBodies.Count == frames)
                {
                    mainBodies.Sort((a, b) => a.Cx.CompareTo(b.Cx));
                    // 4개 메인 몸체가 X축으로 고르게 배치되어 있는지 확인
                    use2dSplit = true;
                    for (int i = 1; i < frames; i++)
                    {
                        if (mainBodies[i].Cx - mainBodies[i - 1].Cx < (w / (double)(frames * 3)))
                        {
                            use2dSplit = false;
                            break;
                        }
                    }
                }
            }

            Marshal.Copy(bytes, 0, bd.Scan0, bytes.Length);
            rgba.UnlockBits(bd);

            var frameBitmaps = new Bitmap[frames];
            int maxW = 1, maxH = 1;
            string modeTag;

            if (use2dSplit)
            {
                modeTag = "cc2d=" + frames;
                // 각 연결 요소를 가장 가까운 메인 몸체 프레임에 귀속
                int[] compToFrame = new int[nextLabel + 1];
                for (int i = 0; i < compToFrame.Length; i++) compToFrame[i] = -1;

                var fMinX = new int[frames];
                var fMaxX = new int[frames];
                var fMinY = new int[frames];
                var fMaxY = new int[frames];
                for (int i = 0; i < frames; i++)
                {
                    fMinX[i] = int.MaxValue; fMaxX[i] = -1;
                    fMinY[i] = int.MaxValue; fMaxY[i] = -1;
                }

                foreach (var c in comps)
                {
                    if (c.Area < 16) continue; // 미세 점 노이즈 제거
                    int bestF = 0;
                    double bestDist = double.MaxValue;
                    for (int i = 0; i < frames; i++)
                    {
                        var mb = mainBodies[i];
                        double gapX = 0;
                        if (c.MaxX < mb.MinX) gapX = mb.MinX - c.MaxX;
                        else if (c.MinX > mb.MaxX) gapX = c.MinX - mb.MaxX;
                        double d = gapX * 10000.0 + Math.Abs(c.Cx - mb.Cx);
                        if (d < bestDist) { bestDist = d; bestF = i; }
                    }
                    compToFrame[c.Id] = bestF;
                    if (c.MinX < fMinX[bestF]) fMinX[bestF] = c.MinX;
                    if (c.MaxX > fMaxX[bestF]) fMaxX[bestF] = c.MaxX;
                    if (c.MinY < fMinY[bestF]) fMinY[bestF] = c.MinY;
                    if (c.MaxY > fMaxY[bestF]) fMaxY[bestF] = c.MaxY;
                }

                // 프레임별 독립 마스킹 비트맵 생성 (페더링 테두리 1px까지 보존)
                for (int f = 0; f < frames; f++)
                {
                    int x0 = Math.Max(0, fMinX[f] - 1);
                    int x1 = Math.Min(w - 1, fMaxX[f] + 1);
                    int y0 = Math.Max(0, fMinY[f] - 1);
                    int y1 = Math.Min(h - 1, fMaxY[f] + 1);
                    int fw = Math.Max(1, x1 - x0 + 1);
                    int fh = Math.Max(1, y1 - y0 + 1);
                    if (fw > maxW) maxW = fw;
                    if (fh > maxH) maxH = fh;

                    var fb = new Bitmap(fw, fh, PixelFormat.Format32bppArgb);
                    var fbd = fb.LockBits(new Rectangle(0, 0, fw, fh), ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
                    byte[] fbytes = new byte[fbd.Stride * fh];

                    for (int y = y0; y <= y1; y++)
                    {
                        for (int x = x0; x <= x1; x++)
                        {
                            int lbl = labels[y * w + x];
                            bool belongs = (lbl > 0 && compToFrame[lbl] == f);
                            if (!belongs && bytes[y * stride + x * 4 + 3] > 0)
                            {
                                // 페더링 반투명 경계 픽셀은 인접 픽셀이 내 프레임이면 포함
                                if ((x > 0 && labels[y * w + x - 1] > 0 && compToFrame[labels[y * w + x - 1]] == f) ||
                                    (x < w - 1 && labels[y * w + x + 1] > 0 && compToFrame[labels[y * w + x + 1]] == f) ||
                                    (y > 0 && labels[(y - 1) * w + x] > 0 && compToFrame[labels[(y - 1) * w + x]] == f) ||
                                    (y < h - 1 && labels[(y + 1) * w + x] > 0 && compToFrame[labels[(y + 1) * w + x]] == f))
                                {
                                    belongs = true;
                                }
                            }
                            if (belongs)
                            {
                                int srcOff = y * stride + x * 4;
                                int dstOff = (y - y0) * fbd.Stride + (x - x0) * 4;
                                fbytes[dstOff] = bytes[srcOff];
                                fbytes[dstOff + 1] = bytes[srcOff + 1];
                                fbytes[dstOff + 2] = bytes[srcOff + 2];
                                fbytes[dstOff + 3] = bytes[srcOff + 3];
                            }
                        }
                    }
                    Marshal.Copy(fbytes, 0, fbd.Scan0, fbytes.Length);
                    fb.UnlockBits(fbd);
                    frameBitmaps[f] = fb;
                }
            }
            else
            {
                modeTag = "valley=" + frames;
                int[] colCounts = new int[w];
                for (int x = 0; x < w; x++)
                {
                    int cnt = 0;
                    for (int y = 0; y < h; y++)
                        if (bytes[y * stride + x * 4 + 3] > 40) cnt++;
                    colCounts[x] = cnt;
                }
                int[] cuts = new int[frames + 1];
                cuts[0] = 0;
                cuts[frames] = w - 1;
                for (int i = 1; i < frames; i++)
                {
                    int ideal = (int)Math.Round((w * i) / (double)frames);
                    int sr = Math.Max(8, (int)Math.Round(w / (double)(frames * 4)));
                    int bestX = ideal, bestVal = int.MaxValue;
                    for (int x = Math.Max(1, ideal - sr); x <= Math.Min(w - 2, ideal + sr); x++)
                    {
                        if (colCounts[x] < bestVal) { bestVal = colCounts[x]; bestX = x; }
                    }
                    cuts[i] = bestX;
                }
                for (int f = 0; f < frames; f++)
                {
                    int x0 = cuts[f], x1 = cuts[f + 1];
                    int minX = x1, maxX = x0, minY = h, maxY = 0;
                    for (int y = 0; y < h; y++)
                    {
                        for (int x = x0; x <= x1; x++)
                        {
                            if (bytes[y * stride + x * 4 + 3] > 32)
                            {
                                if (x < minX) minX = x;
                                if (x > maxX) maxX = x;
                                if (y < minY) minY = y;
                                if (y > maxY) maxY = y;
                            }
                        }
                    }
                    if (maxX < minX || maxY < minY) { minX = x0; maxX = x1; minY = 0; maxY = h - 1; }
                    int fw = maxX - minX + 1;
                    int fh = maxY - minY + 1;
                    if (fw > maxW) maxW = fw;
                    if (fh > maxH) maxH = fh;
                    var fb = new Bitmap(fw, fh, PixelFormat.Format32bppArgb);
                    using (var g = Graphics.FromImage(fb))
                    {
                        g.DrawImage(rgba, new Rectangle(0, 0, fw, fh), new Rectangle(minX, minY, fw, fh), GraphicsUnit.Pixel);
                    }
                    frameBitmaps[f] = fb;
                }
            }

            // 3. 공통 스케일로 1×N 표준 스트립 조립
            double avail = cellSize - bottomMargin * 2;
            double scale = Math.Min((cellSize * targetFill) / maxW, avail / maxH);

            string outDir = Path.GetDirectoryName(outputPath);
            if (!string.IsNullOrEmpty(outDir)) Directory.CreateDirectory(outDir);

            using (var strip = new Bitmap(cellSize * frames, cellSize, PixelFormat.Format32bppArgb))
            using (var gOut = Graphics.FromImage(strip))
            {
                gOut.Clear(Color.Transparent);
                gOut.InterpolationMode = InterpolationMode.HighQualityBicubic;
                gOut.SmoothingMode = SmoothingMode.HighQuality;
                gOut.PixelOffsetMode = PixelOffsetMode.HighQuality;

                for (int i = 0; i < frames; i++)
                {
                    var fb = frameBitmaps[i];
                    int dw = (int)Math.Round(fb.Width * scale);
                    int dh = (int)Math.Round(fb.Height * scale);
                    int dx = (i * cellSize) + (int)Math.Round((cellSize - dw) / 2.0);
                    int dy = (alignY == "center")
                        ? (int)Math.Round((cellSize - dh) / 2.0)
                        : (cellSize - bottomMargin - dh);
                    gOut.DrawImage(fb, new Rectangle(dx, dy, dw, dh), new Rectangle(0, 0, fb.Width, fb.Height), GraphicsUnit.Pixel);
                    fb.Dispose();
                }

                strip.Save(outputPath, ImageFormat.Png);
            }

            return string.Format("OK: {0} ({1} frames, {2}x{2}, {3})", outputPath, frames, cellSize, modeTag);
        }
        finally
        {
            rgba.Dispose();
        }
    }
}
'@
}

$msg = [AnimStripProcessorV2]::Process($InputPath, $OutputPath, $Frames, $CellSize, $TargetFill, $BottomMargin, $AlignY)
Write-Output $msg
