#!/usr/bin/env python3
"""Cuts the Dive Manager brand assets out of design/logo-v2-source.webp (rounded app tile + "Dive Manager" wordmark on a dark page). Needs Pillow + numpy.
   python3 scripts/make-brand.py
   -> public/auth/logo-dark.png   tile + white wordmark   (dark pages, the default look)
      public/auth/logo-light.png  tile + dark wordmark    (light theme)
      public/icon-192.png, icon-512.png (rounded, transparent corners), icon-maskable-512.png (full bleed, for Android), apple-touch-icon.png
      public/favicon.svg (the tile, embedded), public/auth/favicon-32.png and favicon.ico (served at /favicon.ico) ; copies of apple-touch-icon.png and favicon.svg in public/auth/ (the sign-in pages are public)"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, os, io, base64, shutil
here = os.path.dirname(__file__); root = os.path.join(here, "..", "public")
def save(im, path, colors=96):
    """Flat artwork: a limited palette with transparency is ~5x smaller and looks the same."""
    im.convert("RGBA").quantize(colors=colors, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(path, optimize=True)
src = Image.open(os.path.join(here, "..", "design", "logo-v2-source.webp")).convert("RGB"); a = np.array(src).astype(float)
bg = a[50, 50]; diff = np.abs(a - bg).sum(axis=2) > 45
TILE = (335, 398, 665, 727); TEXT_X0 = 700                                  # measured on the source: tile box, text starts right of x=700

def tile_image():
    """The tile as RGBA: its own rounded shape (flood-filled from the corner), edges softened."""
    x0, y0, x1, y1 = TILE; pad = 6
    crop = src.crop((x0 - pad, y0 - pad, x1 + pad, y1 + pad))
    m = Image.fromarray((diff[y0 - pad:y1 + pad, x0 - pad:x1 + pad] * 255).astype("uint8"))
    outside = m.copy(); ImageDraw.floodfill(outside, (0, 0), 128)               # background reachable from the corner
    inside = np.array(outside) != 128                                              # the tile and everything it encloses
    alpha = Image.fromarray((inside * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(0.9))
    t = crop.convert("RGBA"); t.putalpha(alpha)
    return t.crop((pad, pad, pad + (x1 - x0), pad + (y1 - y0)))

def wordmark(colour):
    """Text as colour + alpha (the white strokes over the dark page: least opacity that explains each pixel)."""
    x0, x1 = TEXT_X0, 1670; y0, y1 = 500, 662
    px = a[y0:y1, x0:x1]; al = np.clip(((px - bg) / np.maximum(255 - bg, 1)).max(axis=2), 0, 1)
    al = np.clip((al - 0.1) / 0.8, 0, 1)
    out = np.dstack([np.full(al.shape + (3,), colour, dtype=float), al * 255]).round().astype("uint8")
    return Image.fromarray(out, "RGBA")

def logo(colour, name, width=640):
    """Tile and wordmark laid out exactly as in the source image."""
    tile = tile_image(); txt = wordmark(colour); X0, Y0 = TILE[0], TILE[1]; TY0 = 500
    W = 1670 - X0; H = TILE[3] - Y0
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); im.alpha_composite(tile, (0, 0)); im.alpha_composite(txt, (TEXT_X0 - X0, TY0 - Y0))
    im = im.resize((width, round(H * width / W)), Image.LANCZOS)
    path = os.path.join(root, "auth", name); save(im, path); print(name, im.size, os.path.getsize(path) // 1024, "KB")

logo((248, 250, 252), "logo-dark.png")
logo((15, 23, 42), "logo-light.png")

tile = tile_image()
def icon(size, name, inset=0.0, fill=None):
    canvas = Image.new("RGBA", (size, size), fill or (0, 0, 0, 0))
    inner = round(size * (1 - 2 * inset)); t = tile.resize((inner, inner), Image.LANCZOS)
    canvas.alpha_composite(t, ((size - inner) // 2, (size - inner) // 2)); save(canvas, os.path.join(root, name), 128 if size > 200 else 96); return canvas
icon(192, "icon-192.png"); icon(512, "icon-512.png")
icon(512, "icon-maskable-512.png", inset=0.14, fill=(14, 31, 36, 255))          # Android crops a circle / squircle out of the middle 80 %
icon(180, "apple-touch-icon.png", inset=0.0, fill=(14, 31, 36, 255))              # iOS rounds the corners itself: no transparency
from PIL import ImageEnhance
def small(n):
    """Thin line art turns faint at tab size: shrink in steps, then lift contrast and sharpen so the mask still reads at 16 px."""
    im = tile.resize((n, n), Image.LANCZOS); rgb, a = im.convert("RGB"), im.getchannel("A")
    rgb = ImageEnhance.Contrast(ImageEnhance.Brightness(rgb).enhance(1.35)).enhance(1.45).filter(ImageFilter.UnsharpMask(radius=0.8, percent=140, threshold=0))
    out = rgb.convert("RGBA"); out.putalpha(a); return out
small(32).save(os.path.join(root, "auth", "favicon-32.png"), optimize=True)
frames = [small(n) for n in (48, 32, 16)]
frames[0].save(os.path.join(root, "auth", "favicon.ico"), format="ICO", sizes=[(48, 48), (32, 32), (16, 16)], append_images=frames[1:])   # for browsers that ask for /favicon.ico by themselves
buf = io.BytesIO(); small(96).convert("RGBA").quantize(colors=64, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(buf, "PNG", optimize=True)
svg = f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 96 96"><image width="96" height="96" xlink:href="data:image/png;base64,{base64.b64encode(buf.getvalue()).decode()}"/></svg>\n'
open(os.path.join(root, "favicon.svg"), "w").write(svg)
for f in ("apple-touch-icon.png", "favicon.svg"): shutil.copy(os.path.join(root, f), os.path.join(root, "auth", f))
print("icons written")
