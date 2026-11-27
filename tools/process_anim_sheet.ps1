param(
    [Parameter(Mandatory=$true)][string]$SrcPath,
    [Parameter(Mandatory=$true)][string]$DstPath
)

Add-Type -AssemblyName System.Drawing

$csharp = @"
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class AnimSheetProcessor {
    private static Bitmap ExtractAndClean(Bitmap sheet, Rectangle quadRect, out Rectangle tightBox) {
        int w = quadRect.Width;
        int h = quadRect.Height;
        var cell = new Bitmap(w, h, PixelFormat.Format32bppArgb);
        using (var g = Graphics.FromImage(cell)) {
            g.DrawImage(sheet, new Rectangle(0, 0, w, h), quadRect, GraphicsUnit.Pixel);
        }

        var rect = new Rectangle(0, 0, w, h);
        var data = cell.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
        int stride = data.Stride;
        byte[] buf = new byte[stride * h];
        Marshal.Copy(data.Scan0, buf, 0, buf.Length);

        bool[] visited = new bool[w * h];
        bool[] isBg = new bool[w * h];
        var q = new Queue<int>();

        Func<int,int,bool> isWhiteBg = (x, y) => {
            int idx = y * stride + x * 4;
            if (buf[idx + 3] < 20) return true;
            int b = buf[idx], g = buf[idx + 1], r = buf[idx + 2];
            int maxC = Math.Max(r, Math.Max(g, b));
            int minC = Math.Min(r, Math.Min(g, b));
            return (r >= 232 && g >= 232 && b >= 232 && (maxC - minC) <= 24) || (r >= 244 && g >= 244 && b >= 244);
        };

        Action<int,int> seed = (x, y) => {
            int p = y * w + x;
            if (!visited[p] && isWhiteBg(x, y)) {
                visited[p] = true; isBg[p] = true; q.Enqueue(p);
            }
        };

        for (int x = 0; x < w; x++) { seed(x, 0); seed(x, h - 1); }
        for (int y = 0; y < h; y++) { seed(0, y); seed(w - 1, y); }

        int[] dx = {-1, 1, 0, 0}, dy = {0, 0, -1, 1};
        while (q.Count > 0) {
            int p = q.Dequeue();
            int cx = p % w, cy = p / w;
            for (int k = 0; k < 4; k++) {
                int nx = cx + dx[k], ny = cy + dy[k];
                if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                    int np = ny * w + nx;
                    if (!visited[np] && isWhiteBg(nx, ny)) {
                        visited[np] = true; isBg[np] = true; q.Enqueue(np);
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

        // Remove 2px anti-aliased bright white fringe along outer dark outlines
        for (int pass = 0; pass < 2; pass++) {
            var fades = new List<Tuple<int, byte>>();
            for (int y = 1; y < h - 1; y++) {
                for (int x = 1; x < w - 1; x++) {
                    int idx = y * stride + x * 4;
                    if (buf[idx + 3] == 0) continue;
                    bool adj = buf[idx - 4 + 3] == 0 || buf[idx + 4 + 3] == 0 ||
                               buf[idx - stride + 3] == 0 || buf[idx + stride + 3] == 0;
                    if (!adj) continue;
                    int b = buf[idx], g = buf[idx + 1], r = buf[idx + 2];
                    int luma = (r + g + b) / 3;
                    int sat = Math.Max(r, Math.Max(g, b)) - Math.Min(r, Math.Min(g, b));
                    if (luma >= 212 && sat <= 28) {
                        int na = Math.Max(0, Math.Min(255, (255 - luma) * 5));
                        fades.Add(Tuple.Create(idx, (byte)na));
                    }
                }
            }
            foreach (var f in fades) {
                if (f.Item2 < 12) { buf[f.Item1] = 0; buf[f.Item1 + 1] = 0; buf[f.Item1 + 2] = 0; buf[f.Item1 + 3] = 0; }
                else { buf[f.Item1 + 3] = f.Item2; }
            }
        }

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
        cell.UnlockBits(data);

        if (maxX < minX || maxY < minY) {
            tightBox = new Rectangle(0, 0, w, h);
        } else {
            tightBox = new Rectangle(minX, minY, maxX - minX + 1, maxY - minY + 1);
        }
        return cell;
    }

    public static void BuildSheet(string srcPath, string dstPath, int cellSize) {
        using (var orig = new Bitmap(srcPath)) {
            int hw = orig.Width / 2;
            int hh = orig.Height / 2;
            var quads = new Rectangle[] {
                new Rectangle(0, 0, hw, hh),
                new Rectangle(hw, 0, orig.Width - hw, hh),
                new Rectangle(0, hh, hw, orig.Height - hh),
                new Rectangle(hw, hh, orig.Width - hw, orig.Height - hh)
            };

            var cells = new Bitmap[4];
            var boxes = new Rectangle[4];
            int maxDimAll = 1;
            for (int i = 0; i < 4; i++) {
                cells[i] = ExtractAndClean(orig, quads[i], out boxes[i]);
                if (boxes[i].Width > maxDimAll) maxDimAll = boxes[i].Width;
                if (boxes[i].Height > maxDimAll) maxDimAll = boxes[i].Height;
            }

            // Normalize each frame's height cleanly to targetMax so frames from separate sources match 100% in size
            int pad = (int)Math.Round(cellSize * 0.06);
            int targetMax = cellSize - pad * 2;

            using (var outSheet = new Bitmap(cellSize * 2, cellSize * 2, PixelFormat.Format32bppArgb)) {
                using (var g = Graphics.FromImage(outSheet)) {
                    g.Clear(Color.Transparent);
                    g.SmoothingMode = SmoothingMode.HighQuality;
                    g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                    g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                    g.CompositingQuality = CompositingQuality.HighQuality;

                    for (int i = 0; i < 4; i++) {
                        int col = i % 2;
                        int row = i / 2;
                        var b = boxes[i];
                        double scale = Math.Min((double)targetMax / b.Width, (double)targetMax / b.Height);
                        int dw = (int)Math.Round(b.Width * scale);
                        int dh = (int)Math.Round(b.Height * scale);
                        int ox = col * cellSize + (cellSize - dw) / 2;
                        // Walk frames (row 0): bottom-aligned for steady ground footsteps; Climb frames (row 1): centered
                        int oy = (row == 0)
                            ? (row * cellSize + cellSize - pad - dh)
                            : (row * cellSize + (cellSize - dh) / 2);
                        g.DrawImage(cells[i], new Rectangle(ox, oy, dw, dh), b, GraphicsUnit.Pixel);
                        cells[i].Dispose();
                    }
                }
                string dir = System.IO.Path.GetDirectoryName(dstPath);
                if (!System.IO.Directory.Exists(dir)) System.IO.Directory.CreateDirectory(dir);
                outSheet.Save(dstPath, ImageFormat.Png);
            }
        }
    }
}
"@

Add-Type -TypeDefinition $csharp -ReferencedAssemblies System.Drawing
[AnimSheetProcessor]::BuildSheet($SrcPath, $DstPath, 512)
Write-Output "시트 생성 완료: $DstPath"
