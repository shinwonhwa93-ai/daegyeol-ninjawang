param(
    [string]$RawDir = "C:\Users\user\.gemini\antigravity-cli\brain\6c863fea-eb66-4c1d-a4e9-7919f0f539ec\scratch\cats_raw",
    [string]$OutDir = "C:\Users\user\OneDrive\(3) 개인\대결 닌자왕\assets\images\cats",
    [string[]]$Ids = @()
)

Add-Type -AssemblyName System.Drawing

$csharp = @"
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class CatSpriteProcessor {
    public static void Process(string srcPath, string dstPath, int outSize) {
        using (var orig = new Bitmap(srcPath))
        using (var src = new Bitmap(orig.Width, orig.Height, PixelFormat.Format32bppArgb)) {
            using (var g = Graphics.FromImage(src)) {
                g.DrawImage(orig, 0, 0, orig.Width, orig.Height);
            }

            int w = src.Width;
            int h = src.Height;
            var rect = new Rectangle(0, 0, w, h);
            var data = src.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
            int stride = data.Stride;
            byte[] buf = new byte[stride * h];
            Marshal.Copy(data.Scan0, buf, 0, buf.Length);

            // Check if already transparent at corners
            bool hasAlphaCorner = (buf[3] < 20) || (buf[(w - 1) * 4 + 3] < 20);
            if (!hasAlphaCorner) {
                // Sample background color from 4 corners
                int[] corners = new int[] {
                    0,
                    (w - 1) * 4,
                    (h - 1) * stride,
                    (h - 1) * stride + (w - 1) * 4
                };
                int bgR = 0, bgG = 0, bgB = 0;
                foreach (int idx in corners) {
                    bgB += buf[idx];
                    bgG += buf[idx + 1];
                    bgR += buf[idx + 2];
                }
                bgR /= 4; bgG /= 4; bgB /= 4;

                bool[] visited = new bool[w * h];
                bool[] isBg = new bool[w * h];
                var q = new Queue<int>();

                Func<int, int, bool> matchesBg = (x, y) => {
                    int idx = y * stride + x * 4;
                    int b = buf[idx], g = buf[idx + 1], r = buf[idx + 2], a = buf[idx + 3];
                    if (a < 20) return true;
                    int dr = r - bgR, dg = g - bgG, db = b - bgB;
                    int distSq = dr * dr + dg * dg + db * db;
                    int maxC = Math.Max(r, Math.Max(g, b));
                    int minC = Math.Min(r, Math.Min(g, b));
                    int sat = maxC - minC;
                    return (distSq <= 42 * 42 && sat <= 28) || (r >= 242 && g >= 242 && b >= 242);
                };

                Action<int, int> enqueueIfBg = (x, y) => {
                    int p = y * w + x;
                    if (!visited[p] && matchesBg(x, y)) {
                        visited[p] = true;
                        isBg[p] = true;
                        q.Enqueue(p);
                    }
                };

                for (int x = 0; x < w; x++) { enqueueIfBg(x, 0); enqueueIfBg(x, h - 1); }
                for (int y = 0; y < h; y++) { enqueueIfBg(0, y); enqueueIfBg(w - 1, y); }

                int[] dx = { -1, 1, 0, 0 };
                int[] dy = { 0, 0, -1, 1 };
                while (q.Count > 0) {
                    int p = q.Dequeue();
                    int cx = p % w, cy = p / w;
                    for (int k = 0; k < 4; k++) {
                        int nx = cx + dx[k], ny = cy + dy[k];
                        if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                            int np = ny * w + nx;
                            if (!visited[np] && matchesBg(nx, ny)) {
                                visited[np] = true;
                                isBg[np] = true;
                                q.Enqueue(np);
                            }
                        }
                    }
                }

                for (int y = 0; y < h; y++) {
                    for (int x = 0; x < w; x++) {
                        if (isBg[y * w + x]) {
                            int idx = y * stride + x * 4;
                            buf[idx] = 0; buf[idx + 1] = 0; buf[idx + 2] = 0; buf[idx + 3] = 0;
                        }
                    }
                }

                // Clean 1-2px bright white anti-aliased fringe along outer dark outlines
                for (int pass = 0; pass < 2; pass++) {
                    var toFade = new List<Tuple<int, byte>>();
                    for (int y = 1; y < h - 1; y++) {
                        for (int x = 1; x < w - 1; x++) {
                            int idx = y * stride + x * 4;
                            byte a = buf[idx + 3];
                            if (a == 0) continue;
                            bool adjTransparent =
                                buf[idx - 4 + 3] == 0 || buf[idx + 4 + 3] == 0 ||
                                buf[idx - stride + 3] == 0 || buf[idx + stride + 3] == 0;
                            if (!adjTransparent) continue;
                            int b = buf[idx], g = buf[idx + 1], r = buf[idx + 2];
                            int maxC = Math.Max(r, Math.Max(g, b));
                            int minC = Math.Min(r, Math.Min(g, b));
                            int luma = (r + g + b) / 3;
                            if (luma >= 215 && (maxC - minC) <= 28) {
                                int newA = Math.Max(0, Math.Min(255, (255 - luma) * 5));
                                toFade.Add(Tuple.Create(idx, (byte)newA));
                            }
                        }
                    }
                    foreach (var item in toFade) {
                        int idx = item.Item1;
                        byte na = item.Item2;
                        if (na < 12) {
                            buf[idx] = 0; buf[idx + 1] = 0; buf[idx + 2] = 0; buf[idx + 3] = 0;
                        } else {
                            buf[idx + 3] = na;
                        }
                    }
                }
            }

            // Compute tight bounding box
            int minX = w, minY = h, maxX = -1, maxY = -1;
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (buf[y * stride + x * 4 + 3] > 20) {
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                        if (y < minY) minY = y;
                        if (y > maxY) maxY = y;
                    }
                }
            }

            Marshal.Copy(buf, 0, data.Scan0, buf.Length);
            src.UnlockBits(data);

            if (maxX < minX || maxY < minY) {
                minX = 0; minY = 0; maxX = w - 1; maxY = h - 1;
            }

            int cropW = maxX - minX + 1;
            int cropH = maxY - minY + 1;
            int pad = (int)Math.Round(outSize * 0.05);
            int maxDim = outSize - pad * 2;
            double scale = Math.Min((double)maxDim / cropW, (double)maxDim / cropH);
            int drawW = (int)Math.Round(cropW * scale);
            int drawH = (int)Math.Round(cropH * scale);
            int offX = (outSize - drawW) / 2;
            int offY = (outSize - drawH) / 2;

            using (var outBmp = new Bitmap(outSize, outSize, PixelFormat.Format32bppArgb)) {
                using (var g = Graphics.FromImage(outBmp)) {
                    g.Clear(Color.Transparent);
                    g.SmoothingMode = SmoothingMode.HighQuality;
                    g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                    g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                    g.CompositingQuality = CompositingQuality.HighQuality;
                    g.DrawImage(src, new Rectangle(offX, offY, drawW, drawH), new Rectangle(minX, minY, cropW, cropH), GraphicsUnit.Pixel);
                }
                outBmp.Save(dstPath, ImageFormat.Png);
            }
        }
    }
}
"@

Add-Type -TypeDefinition $csharp -ReferencedAssemblies System.Drawing

if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Path $OutDir -Force | Out-Null }

$files = if ($Ids.Count -gt 0) {
    $Ids | ForEach-Object { Join-Path $RawDir "$_.png" } | Where-Object { Test-Path $_ }
} else {
    Get-ChildItem $RawDir -Filter "*.png" | Select-Object -ExpandProperty FullName
}

foreach ($f in $files) {
    $name = [System.IO.Path]::GetFileName($f)
    $dst = Join-Path $OutDir $name
    [CatSpriteProcessor]::Process($f, $dst, 512)
    Write-Output "처리 완료: $name -> $dst"
}
