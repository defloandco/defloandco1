"""
Process service icons from /public/og/ originals into /public/icons/.
Removes black backgrounds, keeps all others as-is.
"""

from PIL import Image
import os
import shutil

base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
og_dir = os.path.join(base, "public", "og")
out_dir = os.path.join(base, "public", "icons")

os.makedirs(out_dir, exist_ok=True)

# Identify which icons have black backgrounds by sampling top-left corner
for filename in sorted(os.listdir(og_dir)):
    if not filename.endswith(".png"):
        continue

    src = os.path.join(og_dir, filename)
    dst = os.path.join(out_dir, filename)

    img = Image.open(src).convert("RGBA")
    pixels = img.load()
    w, h = img.size

    # Sample corners to detect background color
    # Skip transparent corners (alpha=0 has meaningless RGB values)
    corners = [pixels[2, 2], pixels[w-3, 2], pixels[2, h-3], pixels[w-3, h-3]]
    opaque_corners = [(r, g, b) for r, g, b, a in corners if a > 128]

    if not opaque_corners:
        # Fully transparent corners — icon already has transparent bg, copy as-is
        shutil.copy2(src, dst)
        print(f"  Copied (transparent bg): {filename}")
        continue

    avg_brightness = sum((r * 0.299 + g * 0.587 + b * 0.114) for r, g, b in opaque_corners) / len(opaque_corners)

    if avg_brightness < 50:
        # Dark background — remove it
        result = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        result_px = result.load()

        for y in range(h):
            for x in range(w):
                r, g, b, a = pixels[x, y]
                if a == 0:
                    continue

                brightness = r * 0.299 + g * 0.587 + b * 0.114

                if brightness < 50:
                    continue
                elif brightness < 100:
                    # Anti-alias zone
                    factor = (brightness - 50) / 50
                    result_px[x, y] = (r, g, b, int(factor * a))
                else:
                    result_px[x, y] = (r, g, b, a)

        result.save(dst, "PNG")
        print(f"  Cleaned black bg: {filename}")
    else:
        # Light/white background — copy as-is
        shutil.copy2(src, dst)
        print(f"  Copied: {filename}")

print("Done!")
