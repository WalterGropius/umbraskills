---
name: blur-children-faces
description: Find and softly blur children's faces in photos before they go on a website, social media or print, keeping adults sharp. Use whenever client photos show minors and the client hasn't explicitly consented to showing their faces, or asks to protect them.
---

# Blur children's faces

Default stance: **children's faces are not published without the parents' explicit
consent.** Ask the client. If they hesitate, blur. ("Naší povinností je děti chránit,
ne je sdílet.") Prefer replacing photos with shots from behind or where kids are tiny,
and use blur for the rest.

## Steps

1. Setup (once per environment):
   ```bash
   pip install opencv-python-headless
   # the model is Git LFS: use the media URL, not /raw/ (that returns a 700-byte pointer)
   curl -sSL -o yunet.onnx https://media.githubusercontent.com/media/opencv/opencv_zoo/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx
   ```
2. Detect, then **look at the overlays**:
   ```bash
   python3 -I scripts/detect_faces.py yunet.onnx /tmp/faces photos/*.jpg > faces.json
   montage /tmp/faces/*.jpg -geometry 600x600+4+4 -tile 4x /tmp/facesheet.jpg   # then view it
   ```
   YuNet also finds small, profile and background faces (score ≥ 0.5). Decide per box
   which ones are children. Treat a box at the image edge with a score under 0.6 as
   probably noise.
3. Write `selection.json` with only the children's boxes and blur in place (keep originals
   outside the repo):
   ```bash
   python3 -I scripts/blur_faces.py selection.json photos/
   ```
4. Verify: crop 1–2 results at full resolution and view them. The face must be
   unrecognisable, the blur soft-edged (no hard ellipse), adults untouched.
5. Re-render everything derived from the photos (social templates, OG image, print PDFs),
   and note in the brand README that faces are blurred and why.

## Notes

- Blur is not reversible in the output, but the originals may still sit in git history.
  If the repo is or may become public, tell the user.
- In large print (A5+), even blurred faces draw the eye. Pick a different photo for
  hero and print use.
