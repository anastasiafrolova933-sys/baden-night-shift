# Текстуры моделей → JPEG меньшего размера (с 06.12.2026). Только встроенный в Windows GDI+,
# ничего не скачивает. Вместе с tools/fbx_slim.mjs: --extract → этот скрипт → --replace.
#
#   powershell -File tools/tex_jpeg.ps1 -In <картинка> -Out <файл.jpg> -Size 1024 -Quality 88
#   powershell -File tools/tex_jpeg.ps1 -In <картинка> -Out <файл.png> -Size 1024 -Png  # с прозрачностью (GDI+)
#   powershell -File tools/tex_jpeg.ps1 -In <картинка> -Out <файл.rgba> -Size 1024 -Raw  # сырые RGBA для png_bleed.mjs
#   powershell -File tools/tex_jpeg.ps1 -In <картинка> -Info        # размер, формат, есть ли прозрачность
param(
  [Parameter(Mandatory = $true)][string]$In,
  [string]$Out,
  [int]$Size = 1024,
  [int]$Quality = 88,
  [switch]$Info,
  [switch]$Png,
  [switch]$Raw
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
if (-not ('TexJpeg' -as [type]) -or -not [TexJpeg].GetMethod('ToRaw')) {
  Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public static class TexJpeg {
  public static string Info(string path) {
    using (var bmp = new Bitmap(path)) {
      long low = 0;
      if (Image.IsAlphaPixelFormat(bmp.PixelFormat)) {
        var data = bmp.LockBits(new Rectangle(0, 0, bmp.Width, bmp.Height), ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
        int n = Math.Abs(data.Stride) * bmp.Height;
        var buf = new byte[n];
        Marshal.Copy(data.Scan0, buf, 0, n);
        bmp.UnlockBits(data);
        for (int i = 3; i < n; i += 4) if (buf[i] < 250) low++;
      }
      return bmp.Width + "x" + bmp.Height + " " + bmp.PixelFormat + " прозрачных пикселей: " + low;
    }
  }
  public static void ToRaw(string src, string dst, int size) {
    using (var bmp = new Bitmap(src))
    using (var dstBmp = new Bitmap(size, size, PixelFormat.Format32bppArgb)) {
      using (var g = Graphics.FromImage(dstBmp))
      using (var attr = new ImageAttributes()) {
        g.InterpolationMode = InterpolationMode.HighQualityBicubic;
        g.PixelOffsetMode = PixelOffsetMode.HighQuality;
        g.CompositingQuality = CompositingQuality.HighQuality;
        g.CompositingMode = CompositingMode.SourceCopy;
        attr.SetWrapMode(WrapMode.TileFlipXY);
        g.DrawImage(bmp, new Rectangle(0, 0, size, size), 0, 0, bmp.Width, bmp.Height, GraphicsUnit.Pixel, attr);
      }
      var data = dstBmp.LockBits(new Rectangle(0, 0, size, size), ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
      var row = new byte[size * 4];
      var outBuf = new byte[size * size * 4];
      for (int y = 0; y < size; y++) {
        Marshal.Copy(IntPtr.Add(data.Scan0, y * data.Stride), row, 0, size * 4);
        for (int x = 0; x < size; x++) {
          int s = x * 4, d = (y * size + x) * 4;
          outBuf[d] = row[s + 2]; outBuf[d + 1] = row[s + 1]; outBuf[d + 2] = row[s]; outBuf[d + 3] = row[s + 3];
        }
      }
      dstBmp.UnlockBits(data);
      System.IO.File.WriteAllBytes(dst, outBuf);
    }
  }
  public static void ToPng(string src, string dst, int size) {
    using (var bmp = new Bitmap(src))
    using (var dstBmp = new Bitmap(size, size, PixelFormat.Format32bppArgb)) {
      using (var g = Graphics.FromImage(dstBmp))
      using (var attr = new ImageAttributes()) {
        g.InterpolationMode = InterpolationMode.HighQualityBicubic;
        g.PixelOffsetMode = PixelOffsetMode.HighQuality;
        g.CompositingQuality = CompositingQuality.HighQuality;
        g.CompositingMode = CompositingMode.SourceCopy;
        attr.SetWrapMode(WrapMode.TileFlipXY);
        g.DrawImage(bmp, new Rectangle(0, 0, size, size), 0, 0, bmp.Width, bmp.Height, GraphicsUnit.Pixel, attr);
      }
      dstBmp.Save(dst, ImageFormat.Png);
    }
  }
  public static void ToJpeg(string src, string dst, int size, long quality) {
    using (var bmp = new Bitmap(src))
    using (var dstBmp = new Bitmap(size, size, PixelFormat.Format24bppRgb)) {
      using (var g = Graphics.FromImage(dstBmp))
      using (var attr = new ImageAttributes()) {
        g.InterpolationMode = InterpolationMode.HighQualityBicubic;
        g.PixelOffsetMode = PixelOffsetMode.HighQuality;
        g.CompositingQuality = CompositingQuality.HighQuality;
        g.CompositingMode = CompositingMode.SourceCopy;
        attr.SetWrapMode(WrapMode.TileFlipXY); // без тёмной каймы по краям
        g.DrawImage(bmp, new Rectangle(0, 0, size, size), 0, 0, bmp.Width, bmp.Height, GraphicsUnit.Pixel, attr);
      }
      var codec = Array.Find(ImageCodecInfo.GetImageEncoders(), c => c.FormatID == ImageFormat.Jpeg.Guid);
      var ps = new EncoderParameters(1);
      ps.Param[0] = new EncoderParameter(System.Drawing.Imaging.Encoder.Quality, quality);
      dstBmp.Save(dst, codec, ps);
    }
  }
}
'@
}
$inFull = (Resolve-Path $In).Path
if ($Info) { [TexJpeg]::Info($inFull); return }
if (-not $Out) { throw 'нужен -Out' }
$outFull = [System.IO.Path]::GetFullPath($Out)
if ($Raw) { [TexJpeg]::ToRaw($inFull, $outFull, $Size); $Quality = 0 } elseif ($Png) { [TexJpeg]::ToPng($inFull, $outFull, $Size); $Quality = 0 } else { [TexJpeg]::ToJpeg($inFull, $outFull, $Size, $Quality) }
'{0} → {1} ({2}×{2}, качество {3}): {4} КБ' -f (Split-Path $inFull -Leaf), (Split-Path $outFull -Leaf), $Size, $Quality, [math]::Round((Get-Item $outFull).Length / 1KB)
