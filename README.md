# XTN — Xplorevo Tech Network Website

Official website of **Xplorevo Tech Network (XTN)**, powered by Xplorevo Private Limited.
TCS-format corporate design, pure HTML + CSS + vanilla JS, no build step. Netlify-ready (`netlify.toml` included).

## Pages
- `index.html` — Home: services slider, animated process flowchart, UGC & AI video showcase, clients, badges, testimonials, partner form, careers, functional enquiry form (emails xplorevostn@gmail.com via FormSubmit — one-time activation click required in that inbox).
- `team.html` — Meet Our Team: leadership, business & operations, developers, mission, join-the-network.
- `ai-updates.html` — Daily AI Updates: real AI news, regenerated every morning by `tools/update-ai-news.py` from OpenAI, Google AI Blog, TechCrunch AI, The Verge AI and MIT News AI RSS feeds. SEO: meta/OG/canonical + NewsArticle JSON-LD; see `sitemap.xml` / `robots.txt`.

## Media note
This repository currently holds the **code**. The `assets/` media (MP4 videos, WebP images, logos, team photos) is delivered with the deployment zip and should be added with a regular `git push` (or Git LFS) from a workstation — the API snapshot used for the first upload cannot carry binary files.

## Deploy (Netlify)
Drag the full folder (code + assets) onto https://app.netlify.com/drop, or connect this repo in Netlify with an empty build command and publish directory `.`.
