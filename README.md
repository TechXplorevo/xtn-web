# XTN — Xplorevo Tech Network Website

Official website of **Xplorevo Tech Network (XTN)**, powered by Xplorevo Private Limited.
TCS-format corporate design, pure HTML + CSS + vanilla JS, no build step. Netlify-ready (`netlify.toml` included).

## Pages
- `index.html` — Home: services slider, animated process flowchart, UGC & AI video showcase, clients, badges, testimonials, partner form, careers, functional enquiry form (emails xplorevostn@gmail.com via FormSubmit — one-time activation click required in that inbox).
- `team.html` — Meet Our Team: leadership, business & operations, developers, mission, join-the-network.
- `ai-updates.html` — Daily AI Updates: real AI news, regenerated every morning by `tools/update-ai-news.py` from OpenAI, Google AI Blog, TechCrunch AI, The Verge AI and MIT News AI RSS feeds. SEO: meta/OG/canonical + NewsArticle JSON-LD; see `sitemap.xml` / `robots.txt`.

## Media note
The GitHub API route used to publish this repo stores file contents as text, so it
**cannot carry binary files**: the `.webp`/`.mp4` entries under `assets/` in this
repo are placeholders, not real media. Two mechanisms keep the site whole anyway:
- **Images** — `assets/img-data.js` embeds every image as a data URI and
  `js/img-fix.js` swaps them in automatically on `*.github.io` (GitHub Pages).
- **Showcase videos** — each one falls back to its hosted copy on
  harshu-graphics.netlify.app when the local MP4 is absent.
For a full self-hosted deployment (Netlify/custom domain), deploy the release zip
instead — it contains the real media files — or `git push` the real `assets/`
folder from a workstation once, which also retires both workarounds.

## Deploy (Netlify)
Drag the full folder (code + assets) onto https://app.netlify.com/drop, or connect this repo in Netlify with an empty build command and publish directory `.`.
