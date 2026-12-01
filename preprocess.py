"""Turn a tablet drawing into an MNIST-style 28x28 image.

MNIST digits were made like this: fit the digit into a 20x20 box (keeping the
aspect ratio), put it on a 28x28 canvas, then shift it so its centre of mass is
in the middle. A raw canvas drawing does not look like that, so we repeat it.
"""
import numpy as np
from PIL import Image

INK_THRESHOLD = 30   # 0..255 after inverting; lighter pixels count as paper
MIN_INK_PIXELS = 20  # fewer than this -> treat the canvas as empty


def to_mnist(img: Image.Image):
    """Return a float32 28x28 array in [0, 1] (white ink on black), or None if empty."""
    rgba = img.convert("RGBA")
    paper = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
    gray = np.asarray(Image.alpha_composite(paper, rgba).convert("L"), dtype=np.float32)
    ink = 255.0 - gray

    rows = np.where((ink > INK_THRESHOLD).any(axis=1))[0]
    cols = np.where((ink > INK_THRESHOLD).any(axis=0))[0]
    if (ink > INK_THRESHOLD).sum() < MIN_INK_PIXELS:
        return None
    crop = ink[rows[0]:rows[-1] + 1, cols[0]:cols[-1] + 1]

    h, w = crop.shape
    scale = 20.0 / max(h, w)
    nw, nh = max(1, round(w * scale)), max(1, round(h * scale))
    small = Image.fromarray(crop.astype(np.uint8)).resize((nw, nh), Image.LANCZOS)

    out = np.zeros((28, 28), dtype=np.float32)
    top, left = (28 - nh) // 2, (28 - nw) // 2
    out[top:top + nh, left:left + nw] = np.asarray(small, dtype=np.float32)

    total = out.sum()
    ys, xs = np.indices(out.shape)
    cy, cx = (ys * out).sum() / total, (xs * out).sum() / total
    out = _shift(out, int(round(13.5 - cy)), int(round(13.5 - cx)))

    return np.clip(out / 255.0, 0.0, 1.0)


def _shift(a, dy, dx):
    """Shift a 2D array, filling the uncovered part with zeros."""
    out = np.zeros_like(a)
    h, w = a.shape
    ys, yd = (slice(0, h - dy), slice(dy, h)) if dy >= 0 else (slice(-dy, h), slice(0, h + dy))
    xs, xd = (slice(0, w - dx), slice(dx, w)) if dx >= 0 else (slice(-dx, w), slice(0, w + dx))
    out[yd, xd] = a[ys, xs]
    return out
