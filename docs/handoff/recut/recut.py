# Re-cuts AIMS product photos for a dark ground, guided by each existing (checked) cut-out.
# Usage: batch.py <list file: "src|old|out" per line>
# Per photo: BiRefNet matte -> limited to the old cut-out's footprint (drops mirror reflections and second views the
# old cut dropped) -> holes the model punched into shaded white or glass parts refilled from the old cut (pure studio
# white holes stay open: real gaps) -> outline band de-whitened -> edge tightened -> colours of see-through pixels
# recovered from the white they were mixed with -> cropped.
import gc, sys, time
import numpy as np
from PIL import Image
from scipy import ndimage, signal
from rembg import new_session, remove

sess = new_session("birefnet-general")

def cut(src, old_path, out):
    old = Image.open(old_path).convert("RGBA")
    im = Image.open(src).convert("RGB")
    rgb = np.asarray(im).astype(np.float32)
    H, W = rgb.shape[:2]
    alpha = np.asarray(remove(im, session=sess, only_mask=True)).astype(np.float32) / 255
    oa = np.asarray(old)[..., 3].astype(np.float32) / 255
    if oa.shape[0] > H or oa.shape[1] > W:
        return f"SKIP old larger than photo {old.size} > {im.size}"
    corr = signal.fftconvolve(alpha - alpha.mean(), (oa - oa.mean())[::-1, ::-1], mode="valid")
    y, x = np.unravel_index(np.argmax(corr), corr.shape)
    of = np.zeros((H, W), np.float32)
    of[y : y + oa.shape[0], x : x + oa.shape[1]] = oa
    overlap = (np.minimum(alpha, of).sum() / max(of.sum(), 1))
    foot = ndimage.gaussian_filter(ndimage.grey_dilation((of > 0.3).astype(np.float32), size=(7, 7)), 1.2)
    interior = ndimage.binary_erosion(of > 0.5, iterations=3)
    refill = interior & (alpha < 0.5) & (rgb.min(2) < 246)
    # Grow each refilled patch by 2px inside the old cut, so no ring of near-white pixels around it stays open, and
    # blend its border softly so no outline shows where the refill meets the model's matte.
    grown = ndimage.binary_dilation(refill, iterations=2) & interior & (alpha < 0.5)
    soft = ndimage.gaussian_filter(grown.astype(np.float32), 0.8)
    alpha = np.maximum(alpha, np.minimum(of, soft * 1.6))
    alpha = np.minimum(alpha, foot)
    lab, n = ndimage.label(alpha > 0.1)
    if n > 1:
        sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
        ids = [i + 1 for i, s in enumerate(sizes) if s >= 0.03 * sizes.max()]
        alpha = alpha * ndimage.binary_dilation(np.isin(lab, ids), iterations=2)
    solid = alpha > 0.5
    band = solid & ~ndimage.binary_erosion(solid, iterations=3)
    neutral = (rgb.max(2) - rgb.min(2)) < 16
    alpha = alpha * (1 - np.clip((rgb.min(2) - 215) / 35, 0, 1) * neutral * band)
    alpha = np.clip((alpha - 0.08) / 0.84, 0, 1)
    a = np.maximum(alpha, 1e-3)[..., None]
    fg = np.where(alpha[..., None] > 0.97, rgb, np.clip((rgb - (1 - a) * 255) / a, 0, 255))
    o = Image.fromarray(np.dstack([fg, alpha * 255]).astype(np.uint8), "RGBA")
    o = o.crop(o.getbbox())
    if out.endswith(".webp"):
        o.save(out, "WEBP", quality=90, alpha_quality=100, method=6)
    else:
        o.save(out, optimize=True)
    return f"{o.size} old {old.size} overlap {overlap:.2f} refill {int(refill.sum())}px"

for line in open(sys.argv[1]):
    src, old, out = line.strip().split("|")
    t = time.time()
    try:
        msg = cut(src, old, out)
    except Exception as e:
        msg = f"ERROR {e}"
    print(out.split("/")[-1], msg, f"{time.time() - t:.1f}s", flush=True)
    gc.collect()
