# Deploy XTN Website on Netlify

This package is deployment-ready. It contains the REAL files:
all logos, client/badge images, photos, team photos, UGC videos,
hero/process videos and the Corporate Brochure PDF.

## Option A — Drag & drop (fastest)
1. Unzip `XTN-TCS-FINAL-Codebase.zip`.
2. Open https://app.netlify.com/drop
3. Drag the unzipped folder onto the page.
4. Netlify reads `netlify.toml` automatically (publish = root, no build).

## Option B — Git deploy
Connect the repository, set:
- Build command: (empty)
- Publish directory: `.`

## Notes
- Logos/images/videos load from real files in `assets/` — no
  GitHub Pages workarounds are used on Netlify.
- Forms use FormSubmit and work on Netlify as-is.
- Admin uploads/API need the VPS Node server (README-VPS.md);
  on Netlify `/admin` opens the login page only.
- Custom domain: Site settings → Domain management → add
  `xplorevo.tech` and follow the DNS instructions.
