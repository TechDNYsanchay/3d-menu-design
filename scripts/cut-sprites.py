#!/usr/bin/env python3
"""Cuts an ingredient "set" PNG (several pieces on transparent) into individual sprites.

  python3 -I scripts/cut-sprites.py public/assets/ingredients/basil.png basil
  -> public/assets/_derived/ingredients/basil/01.png ... + index.json (bounding boxes, sizes)

Derived sprites are build inputs for the exploded view; the manifest tracks the set, not the pieces.
Requires Pillow and numpy (scipy optional, used for labelling when available)."""
import sys, os, json
from PIL import Image
import numpy as np

src, name = sys.argv[1], sys.argv[2]
out = os.path.join("public/assets/_derived/ingredients", name)
os.makedirs(out, exist_ok=True)
im = Image.open(src).convert("RGBA")
a = np.array(im)[:, :, 3] > 40

try:
    from scipy import ndimage
    lab, n = ndimage.label(a, structure=np.ones((3, 3)))
except ImportError:  # simple BFS labelling fallback
    lab = np.zeros(a.shape, dtype=np.int32); n = 0
    H, W = a.shape
    for y in range(H):
        for x in range(W):
            if a[y, x] and not lab[y, x]:
                n += 1; stack = [(y, x)]; lab[y, x] = n
                while stack:
                    cy, cx = stack.pop()
                    for dy in (-1, 0, 1):
                        for dx in (-1, 0, 1):
                            ny, nx = cy + dy, cx + dx
                            if 0 <= ny < H and 0 <= nx < W and a[ny, nx] and not lab[ny, nx]:
                                lab[ny, nx] = n; stack.append((ny, nx))

pieces = []
min_area = a.sum() * 0.01  # ignore crumbs under 1% of the total ink
for i in range(1, n + 1):
    ys, xs = np.where(lab == i)
    if len(ys) < min_area: continue
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    pad = 6
    y0, x0 = max(0, y0 - pad), max(0, x0 - pad); y1, x1 = min(a.shape[0], y1 + pad), min(a.shape[1], x1 + pad)
    crop = np.array(im)[y0:y1, x0:x1].copy()
    crop[:, :, 3] = np.where(lab[y0:y1, x0:x1] == i, crop[:, :, 3], 0)  # drop neighbours inside the box
    pieces.append({"box": [int(x0), int(y0), int(x1), int(y1)], "arr": crop})
pieces.sort(key=lambda p: (p["box"][1] // 200, p["box"][0]))  # reading order
index = []
for k, p in enumerate(pieces, 1):
    fn = f"{k:02d}.png"; Image.fromarray(p["arr"], "RGBA").save(os.path.join(out, fn), optimize=True)
    x0, y0, x1, y1 = p["box"]
    index.append({"file": fn, "w": x1 - x0, "h": y1 - y0, "cx": (x0 + x1) / 2 / im.width, "cy": (y0 + y1) / 2 / im.height, "scale": (x1 - x0) / im.width})
json.dump({"source": src, "canvas": [im.width, im.height], "pieces": index}, open(os.path.join(out, "index.json"), "w"), indent=2)
print(f"{name}: {len(index)} sprites -> {out}")
