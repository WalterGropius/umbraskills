"""Detect faces with OpenCV YuNet and write numbered overlays for review.

Usage: python3 detect_faces.py yunet.onnx OUT_DIR image1.jpg [image2.jpg ...] > faces.json
Prints {"image.jpg": [[x, y, w, h, score], ...]} and writes OUT_DIR/<image> with
red numbered boxes, so a human (or Claude, by viewing the overlay) can decide which
indices are children.
"""
import cv2, sys, json, os

model, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
res = {}
for p in sys.argv[3:]:
    img = cv2.imread(p)
    h, w = img.shape[:2]
    det = cv2.FaceDetectorYN.create(model, "", (w, h), 0.5)
    _, faces = det.detect(img)
    boxes = [] if faces is None else [[int(v) for v in f[:4]] + [round(float(f[-1]), 2)] for f in faces]
    res[os.path.basename(p)] = boxes
    vis = img.copy()
    t = max(2, w // 400)
    for i, (x, y, bw, bh, s) in enumerate(boxes):
        cv2.rectangle(vis, (x, y), (x + bw, y + bh), (0, 0, 255), t)
        cv2.putText(vis, f"{i}:{s}", (x, max(20, y - 10)), 0, t / 2, (0, 0, 255), t)
    scale = 1200 / max(w, h)
    cv2.imwrite(os.path.join(out, os.path.basename(p)), cv2.resize(vis, (int(w * scale), int(h * scale))))
print(json.dumps(res, indent=1))
