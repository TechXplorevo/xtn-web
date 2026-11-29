#!/usr/bin/env python3
"""
XTN — AI Updates page generator (tools/update-ai-news.py)
----------------------------------------------------------
Fetches REAL AI news from the public RSS feeds of reputable
sources, then rebuilds ai-updates.html (SEO-optimised, with
JSON-LD structured data) in the TCS-format design system.

Run it any time:   python3 tools/update-ai-news.py
It is also run daily by a scheduled job. No API keys needed.
Only headlines + short summaries are shown, always credited
and linked to the original article — nothing is invented.
"""
import urllib.request, xml.etree.ElementTree as ET
import json, re, html, email.utils, datetime, os, sys

FEEDS = [
    ("OpenAI News",    "https://openai.com/news/rss.xml"),
    ("Google AI Blog", "https://blog.google/innovation-and-ai/technology/ai/rss/"),
    ("TechCrunch AI",  "https://techcrunch.com/category/artificial-intelligence/feed/"),
    ("The Verge AI",   "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml"),
    ("MIT News AI",    "https://news.mit.edu/rss/topic/artificial-intelligence2"),
]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def clean(t):
    t = re.sub(r"<[^>]+>", " ", t or "")
    return re.sub(r"\s+", " ", html.unescape(t)).strip()

def fetch():
    items = []
    for source, url in FEEDS:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 XTN-NewsBot"})
            root = ET.fromstring(urllib.request.urlopen(req, timeout=20).read())
            ns = {"atom": "http://www.w3.org/2005/Atom"}
            entries = root.findall(".//item") or root.findall("atom:entry", ns)
            got = 0
            for e in entries:
                if got >= 4: break
                def txt(tag, nsmap=None):
                    el = e.find(tag, nsmap) if nsmap else e.find(tag)
                    return el.text if el is not None and el.text else ""
                title = clean(txt("title") or txt("atom:title", ns))
                link = txt("link") or (e.find("atom:link", ns).get("href") if e.find("atom:link", ns) is not None else "")
                desc = clean(txt("description") or txt("atom:summary", ns))[:280]
                date = txt("pubDate") or txt("atom:updated", ns) or txt("atom:published", ns)
                try:
                    dt = email.utils.parsedate_to_datetime(date) if date and "," in date else datetime.datetime.fromisoformat(date.replace("Z", "+00:00"))
                except Exception:
                    dt = None
                if title and link:
                    items.append({"source": source, "title": title, "link": link.strip(),
                                  "summary": desc, "date": dt})
                    got += 1
        except Exception as ex:
            print(f"WARN: {source} failed: {ex}", file=sys.stderr)
    items.sort(key=lambda x: x["date"] or datetime.datetime.min.replace(tzinfo=datetime.timezone.utc), reverse=True)
    return items[:12]

def esc(s): return html.escape(s, quote=True)

def build(items):
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=5, minutes=30)))
    stamp = now.strftime("%d %B %Y, %I:%M %p IST")
    cards, ld = [], []
    for it in items:
        d = it["date"].strftime("%d %b %Y") if it["date"] else ""
        iso = it["date"].isoformat() if it["date"] else ""
        cards.append(f'''    <article class="news-card">
      <p class="news-meta"><span class="news-source">{esc(it["source"])}</span><time datetime="{iso}">{d}</time></p>
      <h3><a href="{esc(it["link"])}" target="_blank" rel="noopener">{esc(it["title"])}</a></h3>
      <p>{esc(it["summary"])}</p>
      <a class="news-link" href="{esc(it["link"])}" target="_blank" rel="noopener">Read at {esc(it["source"])} →</a>
    </article>''')
        ld.append({"@type": "NewsArticle", "headline": it["title"], "datePublished": iso,
                   "author": {"@type": "Organization", "name": it["source"]},
                   "url": it["link"]})
    jsonld = {"@context": "https://schema.org", "@type": "ItemList",
              "name": "AI Updates — Daily Artificial Intelligence News by XTN",
              "itemListElement": [{"@type": "ListItem", "position": i + 1, "item": a} for i, a in enumerate(ld)]}
    return TEMPLATE.replace("<!--CARDS-->", "\n".join(cards)) \
                   .replace("<!--STAMP-->", stamp) \
                   .replace("<!--JSONLD-->", json.dumps(jsonld, ensure_ascii=False, indent=1))

TEMPLATE = r"""<!DOCTYPE html>
<!--
  XTN — AI Updates (ai-updates.html) | GENERATED FILE.
  Do not edit the news cards by hand — run tools/update-ai-news.py
  (it fetches real AI news from OpenAI, Google AI Blog, TechCrunch,
  The Verge and MIT News RSS feeds and rebuilds this page daily).
  SEO: unique title/description, canonical, Open Graph, Twitter
  cards and ItemList/NewsArticle JSON-LD are all baked in.
-->
<html lang="en">
<head>
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-M2BQS4FT');</script>
<!-- End Google Tag Manager -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AI Updates — Daily Artificial Intelligence News, Tools & Research | XTN</title>
<meta name="description" content="Daily AI updates from XTN: real artificial intelligence news, model launches, research and industry moves from OpenAI, Google, TechCrunch, The Verge and MIT — updated every day.">
<link rel="canonical" href="https://xplorevo.tech/ai-updates.html">
<meta property="og:type" content="website">
<meta property="og:title" content="AI Updates — Daily Artificial Intelligence News | XTN">
<meta property="og:description" content="Real AI news, updated daily: model launches, research breakthroughs and industry moves, curated by Xplorevo Tech Network.">
<meta property="og:image" content="https://xplorevo.tech/assets/hero-poster.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index, follow">
<link rel="icon" href="assets/logo.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#071a30">
<link rel="apple-touch-icon" href="assets/icon-192.png">
<link rel="stylesheet" href="css/style.css">
<script type="application/ld+json">
<!--JSONLD-->
</script>
</head>
<body>
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-M2BQS4FT"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
<div id="scroll-progress"></div>
<header class="site-header">
  <a href="index.html" class="logo-link" aria-label="XTN — home"><img src="assets/xtn-logo-dark.webp" alt="XTN logo"></a>
  <button id="navToggle" class="nav-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
  <nav id="mainNav">
    <a href="index.html#services">Services</a>
    <a href="index.html#process">Process</a>
    <a href="index.html#showcase">Showcase</a>
    <a href="team.html">Team</a>
    <a href="ai-updates.html">AI Updates</a>
    <a href="index.html#contact" class="nav-cta">Start a Project</a>
  </nav>
</header>

<section class="section ai-head">
  <p class="kicker dark">XTN Intelligence — Updated Daily</p>
  <h1>AI Updates: daily artificial intelligence news</h1>
  <p class="lead-text">Real AI news — model launches, research and industry moves — collected every day from OpenAI, the Google AI Blog, TechCrunch, The Verge and MIT News. Every story is credited and linked to its original source.</p>
  <p class="news-stamp">Last updated: <!--STAMP--></p>
</section>

<section class="section alt">
  <div class="news-grid">
<!--CARDS-->
  </div>
  <p class="lead-text center" style="margin-top:26px">Want AI working inside your business? <a href="index.html#contact" style="color:var(--blue);font-weight:600">Talk to XTN →</a></p>
</section>

<footer>
  <div class="footer-grid">
    <div class="footer-col">
      <img src="assets/xtn-logo-dark.webp" alt="XTN logo" class="footer-logo">
      <p><strong>Xplorevo Tech Network (XTN)</strong><br>Powered by Xplorevo Private Limited</p>
      <p>Engineering the Next Generation of Digital Products. One Technology Partner. End-to-End Execution.</p>
    </div>
    <div class="footer-col">
      <h4>Services</h4>
      <a href="index.html#services">Full-Stack Development</a><a href="index.html#services">Mobile &amp; App Development</a>
      <a href="index.html#services">AI / ML Integration</a><a href="index.html#services">Cybersecurity</a>
      <a href="index.html#services">Cloud &amp; DevOps</a><a href="index.html#services">Digital Marketing</a>
      <a href="index.html#services">AI Content Creation</a><a href="index.html#services">Social Media Management</a>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <a href="index.html#clients-top">Our Clients</a><a href="index.html#showcase">Video Showcase</a>
      <a href="index.html#process">Our Process</a><a href="team.html">Meet Our Team</a>
      <a href="ai-updates.html">AI Updates</a><a href="index.html#partner">Be a Partner</a>
      <a href="index.html#careers">Careers</a><a href="index.html#contact">Start a Project</a>
    </div>
    <div class="footer-col">
      <h4>Connect With Us</h4>
      <a href="https://wa.me/919270772205" target="_blank" rel="noopener">WhatsApp: +91 92707 72205</a>
      <a href="https://www.instagram.com/xplorevo_tech_network/" target="_blank" rel="noopener">Instagram: @xplorevo_tech_network</a>
      <a href="https://www.linkedin.com/company/xtn-xplorevo-tech-network/?originalSubdomain=in" target="_blank" rel="noopener">LinkedIn: XTN — Xplorevo Tech Network</a>
      <a href="mailto:projects@xplorevo.tech">projects@xplorevo.tech</a>
      <a href="mailto:contact@xplorevo.tech">contact@xplorevo.tech</a>
      <a href="tel:+919763262025">Call: +91 97632 62025</a>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© 2026 Xplorevo Private Limited. All rights reserved.</p>
    <p><a href="https://xplorevo.tech" target="_blank" rel="noopener">xplorevo.tech</a></p>
  </div>
</footer>
<script src="js/img-fix.js"></script>
<script src="js/a2hs.js"></script>
<!-- Add-to-Home-Screen popup: shown once per device only (js/a2hs.js) -->
<div class="a2hs" id="a2hsPopup" hidden role="dialog" aria-label="Add XTN to your home screen">
  <button class="a2hs-close" id="a2hsClose" type="button" aria-label="Close">&times;</button>
  <img class="a2hs-logo" src="assets/logo.webp" alt="XTN logo">
  <h3>Use XTN as an app</h3>
  <p>Add XTN to your home screen for one-tap access &mdash; and get the <strong>daily AI updates</strong> every morning, right from your home screen.</p>
  <div class="a2hs-actions">
    <button class="btn btn-dark" id="a2hsAdd" type="button">Add to Home Screen</button>
    <button class="a2hs-later" id="a2hsLater" type="button">Not now</button>
  </div>
  <p class="a2hs-steps" id="a2hsSteps" hidden></p>
</div>
<!-- Sticky mobile action bar -->
<div class="mobile-cta"><a class="cta-project" href="index.html#contact">Start a Project</a><a class="cta-wa" href="https://wa.me/919270772205" target="_blank" rel="noopener">WhatsApp Us</a></div>

<script>
const nav=document.getElementById("mainNav"),toggle=document.getElementById("navToggle");
toggle.addEventListener("click",()=>{const o=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",o);});
addEventListener("scroll",()=>{const m=document.documentElement.scrollHeight-innerHeight;document.getElementById("scroll-progress").style.width=(m>0?scrollY/m*100:0)+"%";},{passive:true});
</script>
</body>
</html>
"""

if __name__ == "__main__":
    items = fetch()
    if len(items) < 3:
        print("ABORT: too few items fetched, keeping previous page", file=sys.stderr); sys.exit(1)
    out = os.path.join(ROOT, "ai-updates.html")
    open(out, "w", encoding="utf-8").write(build(items))
    print(f"OK: wrote {out} with {len(items)} stories")
