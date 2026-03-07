"""
Generate logo variants for the DeFlo & Co site.

Input:  public/logo.png (white text on brown background)
Output: public/logo-light.png (white text, transparent background)
        public/logo-dark.png  (dark text, transparent background)

Uses luminance to determine text vs background, preserving anti-aliased edges.
"""

from PIL import Image
import os

base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = os.path.join(base, "public", "logo.png")

img = Image.open(src).convert("RGBA")
pixels = img.load()
w, h = img.size

# Sample the background color from top-left corner
bg_r, bg_g, bg_b, _ = pixels[2, 2]

# Build light and dark variants
light = Image.new("RGBA", (w, h), (0, 0, 0, 0))
dark = Image.new("RGBA", (w, h), (0, 0, 0, 0))
light_px = light.load()
dark_px = dark.load()

for y in range(h):
    for x in range(w):
        r, g, b, a = pixels[x, y]
        if a == 0:
            continue

        # Calculate how far this pixel is from the background color toward white.
        # 0.0 = pure background, 1.0 = pure white text
        dist_r = (r - bg_r) / max(255 - bg_r, 1)
        dist_g = (g - bg_g) / max(255 - bg_g, 1)
        dist_b = (b - bg_b) / max(255 - bg_b, 1)
        text_amount = max(0.0, min(1.0, (dist_r + dist_g + dist_b) / 3))

        # Alpha = how much "text" is in this pixel (anti-aliased edges get partial alpha)
        new_alpha = int(text_amount * a)

        if new_alpha < 2:
            continue

        # Light: white text
        light_px[x, y] = (255, 255, 255, new_alpha)
        # Dark: near-black text (#1a1a1a)
        dark_px[x, y] = (26, 26, 26, new_alpha)

light_path = os.path.join(base, "public", "logo-light.png")
light.save(light_path, "PNG")
print(f"Saved: {light_path}")

dark_path = os.path.join(base, "public", "logo-dark.png")
dark.save(dark_path, "PNG")
print(f"Saved: {dark_path}")

print(f"Dimensions: {w}x{h}")
print(f"Background sample: rgb({bg_r}, {bg_g}, {bg_b})")
