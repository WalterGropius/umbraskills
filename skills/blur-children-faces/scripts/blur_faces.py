"""Soft-blur selected faces in place (feathered ellipse + strong gaussian).

Usage: python3 blur_faces.py selection.json IMAGE_DIR
selection.json: {"image.jpg": [[x, y, w, h], ...], ...}  (boxes from detect_faces.py,
only the ones to blur — i.e. the children). Images are overwritten; keep originals
elsewhere if you need them.
"""
import cv2, json, sys, numpy as np

sel = json.load(open(sys.argv[1]))
d = sys.argv[2]
for name, boxes in sel.items():
    if not boxes:
        continue
    p = f"{d}/{name}"
    img = cv2.imread(p)
    h, w = img.shape[:2]
    mask = np.zeros((h, w), np.float32)
    for x, y, bw, bh, *_ in boxes:
        cv2.ellipse(mask, (int(x + bw / 2), int(y + bh / 2)), (int(bw * 0.8), int(bh * 0.78)), 0, 0, 360, 1.0, -1)
    mask = cv2.GaussianBlur(mask, (0, 0), max(4, w / 250))[..., None]
    biggest = max(b[3] for b in boxes)
    blurred = cv2.GaussianBlur(img, (0, 0), max(6, biggest / 7))
    cv2.imwrite(p, (img * (1 - mask) + blurred * mask).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 90])
    print("blurred", name, len(boxes))
