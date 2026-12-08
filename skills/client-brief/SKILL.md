---
name: client-brief
description: Rebuild the full picture of a client project from Gmail threads, Google Drive folders and pasted chat logs (Messenger, WhatsApp), then turn it into a list of open requests, blockers and deliverables. Use when the user says "check all the emails from them", "what do they want", or "make all they wanted" for a client.
---

# Client brief from email + Drive + chat

Goal: nothing the client asked for gets lost, and every deliverable is checked against
what they actually said, not against memory.

## 1. Collect

- **Gmail**: search by name, project/domain keyword **and** each known address.
  Search previews can drop dots from addresses (`svobodova.michaela` shows as
  `svobodovamichaela`). Always `get_thread` and copy addresses from the full thread.
  Re-run the search with the dotted addresses and `after:<last thread date>` to catch
  newer mail. Read every thread in full, including your own replies (they contain
  promises and open questions).
- **Drive**: list the shared folder (`parentId = '<id>'`), and search titles for the
  project name. Docs from the client may contain **credentials** (registrar logins).
  Don't use them and don't repeat them. Tell the user they're sitting in a shared doc.
- **Large Drive photos** (15–30 MB): the Drive connector returns base64 and is too large.
  If the folder is shared by link, download directly:
  `curl -sSL -o out.jpg "https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t"`,
  then resize (`convert -resize 2400x2400`) and make a contact sheet
  (`montage -label '%t' small/*.jpg -geometry 360x360+6+6 -tile 6x sheet.jpg`) to view.
- **Chat paste**: treat as the latest state. It's often truncated, so note what's missing.
- **Repo / live site**: check every branch (`git fetch origin main`). The newest work is
  often on `main`, not on the session branch. Check the live URL and the custom domain
  (DNS, Vercel domain config).

## 2. Distil (write it down before building)

| Column | Content |
| --- | --- |
| Asked | Quote/paraphrase + date + who |
| Promised by us | What our replies committed to |
| Answered | Client decisions (e.g. "no kids' faces", "static site, events on FB") |
| Blocked on client | Missing text, consent, mailbox, DNS access, phone numbers |
| Deliverable | File/PR/link that closes it |

Typical hidden blockers: the printed email address doesn't exist yet, the domain is still
parked at the registrar, a consent question was answered later in the thread, or there
are placeholder texts (`TODO`) the client already approved.

## 3. Deliver and report

- Build only what's asked plus what's strictly needed for it to work (e.g. vouchers
  print the URL → the site needs a voucher section and must be live).
- Final report: what was made (links), what the client must still do/confirm, and
  anything sensitive you noticed (credentials in docs, children in photos). Keep it short.
