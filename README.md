# umbraskills

Reusable [Claude skills](https://docs.claude.com/en/docs/claude-code/skills) for small
client jobs: website + brand + print for one client, done end to end.
Distilled from the *Myslím srdcem* project (web, social kit, business cards, Christmas vouchers).

| Skill | Use it for |
| --- | --- |
| [`client-brief`](skills/client-brief/SKILL.md) | Pull together everything a client said across Gmail, Drive and chat, and list asks, blockers and deliverables |
| [`print-kit`](skills/print-kit/SKILL.md) | Business cards, gift vouchers, leaflets as print-ready PDFs (bleed, embedded fonts) + previews, from HTML/CSS |
| [`blur-children-faces`](skills/blur-children-faces/SKILL.md) | Detect faces (OpenCV YuNet) and softly blur the children's before publishing |

## Install

Copy (or symlink) the folders you want into `~/.claude/skills/` (personal) or a project's
`.claude/skills/`:

```bash
git clone https://github.com/WalterGropius/umbraskills
mkdir -p ~/.claude/skills && cp -r umbraskills/skills/* ~/.claude/skills/
```

## Requirements

- `print-kit`: Node + Playwright (Chromium); `pip install qrcode` for QR codes
- `blur-children-faces`: `pip install opencv-python-headless`, ImageMagick for contact sheets
- `client-brief`: Gmail and Google Drive connectors
