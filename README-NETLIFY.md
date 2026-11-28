# XTN Website — FINAL TCS-Format Codebase (matches the preview exactly)

This is the codebase for the CURRENT preview design — not the earlier drafts.
Professional enterprise layout (TCS/IBM style): black logo-only header, brightened
video hero, sliding nine-domain services, animated 6-step flowchart, ONE gliding
UGC showcase (15 local videos + Drive thumbnails), clickable client redirects,
functional form to xplorevostn@gmail.com.

## Deploy on Netlify
1. Drag & drop: extract, drag this folder onto https://app.netlify.com/drop — done.
2. Or Git: push to a repo, Netlify → Import, build command empty, publish "." (netlify.toml already sets it).
3. Custom domain: Netlify → Domain management → add xplorevo.tech.

## Files
- index.html / css/style.css / js/main.js — all commented section-by-section
- assets/logo.png, assets/xtn-logo-dark.png (transparent, for dark surfaces), assets/logo-brochure.png
- assets/clients/ — 7 client logos (RebelMediaHQ reuses the Xplorevo image, as the live site does)
- assets/ugc/ — all 15 showcase MP4s + posters (local, nothing streams from outside)
- assets/drive/ — Drive thumbnails for the 10 Drive-sourced videos
- assets/bg-loop.mp4 — brightened hero background video
- netlify.toml — build, redirects, cache headers

## Form (functional)
Submissions POST to FormSubmit's AJAX endpoint for xplorevostn@gmail.com and show an
on-page "successfully received" panel. ONE-TIME: first submission sends an activation
email to that inbox — click Activate once; all later enquiries deliver automatically.

## Speed
Logo 2.2 MB → 40 KB, client logos compressed, images lazy-load, videos preload="none".
