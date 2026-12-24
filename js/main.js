/* ============================================================
   XTN — TCS-format main script
   Developers, in order:
   1) DATA   — clients, services, videos, testimonials (edit here)
   2) RENDER — builds the grids/sliders from DATA
   3) MOTION — services slider, showcase glide, flowchart, progress
   4) FORMS  — functional delivery to xplorevostn@gmail.com
   ============================================================ */

/* ---------- 1) DATA (real content only) ---------- */
/* Clients: logo + name + redirect URL supplied by the user (28 Nov 2026).
   RebelMediaHQ reuses the Xplorevo image — that is what the live
   xplorevo.tech site itself does; swap in Rebel's own logo when supplied. */
const CLIENTS = [
  { name:"Xplorevo Pvt Ltd",        img:"assets/clients/xplorevo.webp",   url:"https://xplorevo.tech/" },
  { name:"VeriPeers",               img:"assets/clients/veripeers.webp", url:"https://veripeers.com" },
  { name:"E-Cell MESWCOE, Pune",    img:"assets/clients/ecell.webp",      url:"https://ecellmeswcoe.vercel.app/" },
  { name:"Dasvande Technologies",   img:"assets/clients/dasvande.webp",   url:"https://jobs.dairydictionary.com/" },
  { name:"Gramintech Foundation",  img:"assets/clients/gramintech.webp", url:"https://gramintechfoundation.netlify.app/" },
  { name:"Dairy Dictionaries",      img:"assets/clients/dairy.webp",      url:"https://jobs.dairydictionary.com/" },
  { name:"LearnTech Counselling",   img:"assets/clients/learntech.webp",  url:"https://learntechcounselling.netlify.app/" },
  { name:"RebelMediaHQ",            img:"assets/clients/rebel.webp",     url:"https://rebelmediahq.online/" },
  { name:"AI Vidya Academy",        img:"assets/clients/ai-vidya-academy.webp", url:"" },
  { name:"Global CXO Awards",       img:"assets/clients/global-cxo-awards.webp", url:"" },
  { name:"RiVirtual",               img:"assets/clients/rivirtual.webp",  url:"" },
];

/* The nine domains (services slider) */
const SERVICES = [
  { n:"01", t:"Full-Stack Development", d:"Production-grade web apps, APIs, and platforms for real clients.", tags:["React","Node.js","Next.js","PostgreSQL"] },
  { n:"02", t:"Mobile & App Dev", d:"Cross-platform mobile solutions — practical, user-first, deployed.", tags:["Flutter","React Native","iOS","Android"] },
  { n:"03", t:"AI / ML Integration", d:"From chatbots to computer vision — intelligent systems that work in production.", tags:["Python","TensorFlow","LLMs","OpenCV"] },
  { n:"04", t:"Cybersecurity", d:"Security audits, penetration testing, and hardened architectures.", tags:["Pen Testing","OWASP","CTF","Linux"] },
  { n:"05", t:"Cloud & DevOps", d:"CI/CD pipelines, containerization, and scalable infrastructure.", tags:["AWS","Docker","Kubernetes","GH Actions"] },
  { n:"06", t:"UI/UX & Design", d:"Research-backed, pixel-perfect interfaces that prototype, test, and ship.", tags:["Figma","Design Systems","Prototyping","UX Research"] },
  { n:"07", t:"Digital Marketing", d:"Campaigns and growth execution that turn your website and content into enquiries.", tags:["Meta Ads","Lead Generation","Funnels","Analytics"] },
  { n:"08", t:"AI Content Creation", d:"AI-assisted video and content production — explainers, short-form social videos, brand storytelling.", tags:["AI Video","Explainers","Short-Form","Brand Content"] },
  { n:"09", t:"Social Media Management", d:"Strategy, content planning and day-to-day management of your social presence.", tags:["Strategy","Content Planning","Management","Campaigns"] },
];

/* YouTube videos (Drive-hosted, user-supplied folders 24 Dec 2026) — shown FIRST
   in the showcase with Drive thumbnails; click opens the video player. */
const YT_VIDEOS = [
  [
    "1FLSkoR_gH4HLF8yYv8EYR7IRgKmxraVM",
    "AI Solutions",
    "YouTube Video \u2014 YourWebsite.io"
  ],
  [
    "1YUFlBObBRuvLVRaJaNv6jA2pVNh_6HAr",
    "10X Website Audit",
    "YouTube Video \u2014 YourWebsite.io"
  ],
  [
    "1pq1BfpBWFwhRUfTAcgqCovVk_nQOGy7w",
    "Design",
    "YouTube Video \u2014 YourWebsite.io"
  ],
  [
    "1PDPJyGV-JHUX65_piIZXRWQn6lp0581Z",
    "Development",
    "YouTube Video \u2014 YourWebsite.io"
  ],
  [
    "1hCvFRV_5RRRHBcjKm77kusS82VCjgpEF",
    "Growth Solutions",
    "YouTube Video \u2014 YourWebsite.io"
  ],
  [
    "1l80YKmrPsMKiglGnU__XjltBOVxnHIua",
    "Technology",
    "YouTube Video \u2014 YourWebsite.io"
  ],
  [
    "1Ds1seljR4mszDqebK_XHqq8jUUUkOdiW",
    "Website Solutions",
    "YouTube Video \u2014 YourWebsite.io"
  ],
  [
    "1xG34K8pYoDBXoYTjIxhwCX2yJrnU_CvI",
    "YourWebsite \u2014 Professional",
    "YouTube Video \u2014 YourWebsite.io"
  ],
  [
    "1oQOG7GOthy5MN9HxuELN0wSutj6pnxI-",
    "Accessibility",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1Vub1xqf2NvQ6DiDfbuzAkvNnkg7GR_BZ",
    "Agentic Testing",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1GBQvFGEOa0V-Oq0cl8fOyrknZEqYgRSc",
    "AI LLM Testing",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1PMODSZmtXh5mFsd6bYfPkrO5TgEmOErF",
    "API Security",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1Mmf5dPKIaqMb7hhErKH1sr6Yq_0MeqS0",
    "Copilot code",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1oX7gkEfNtB23ne2d0aXG6YxD0TovJz84",
    "Mobile App Testing",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1en6JylPO_eoyMWQJG-437_RPLTPxZSzA",
    "NEW ONE",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1n83g7d0qHCUBf-j-SZFxZRioagIllBbA",
    "No AQ Team",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1htCjhZa1-Tx_2o_Tw-ao-5_X8oSedxVF",
    "Penetration Testing",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1lCJLOt1xnQYLAGjAJWsB5beK0A3QO6Ne",
    "Playwright",
    "YouTube Video \u2014 iTester"
  ],
  [
    "19TrybTqPuS-ukgkyOBBjZ-VTkgWr5N_Q",
    "Quality Engineering Retainer",
    "YouTube Video \u2014 iTester"
  ],
  [
    "17rTsUi22g8Mifgf4_3ncEpNJFX58U5QF",
    "Revenue leads",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1u-01zc6gbHLHgtCQ80EhRBVSvbZUGeWO",
    "social media ad spend",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1xLt-RnmFVBPmxkHpoMl1xQFhw_YiO2hF",
    "Vibe coding",
    "YouTube Video \u2014 iTester"
  ],
  [
    "1TgvyhcVB5kSrBEjGxSGvUtO2FiNFsbQd",
    "Website Lead funnel",
    "YouTube Video \u2014 iTester"
  ]
];

/* ONE showcase: all 15 videos, stored LOCALLY in assets/ugc/.
   Posters for the 10 Drive-sourced videos are the Drive's own thumbnails (assets/drive/). */
const VIDEOS = [
  ["client-reel-1","assets/drive/client-reel-1.webp","Client AI Reel 01","Brand Reel"],
  ["client-reel-2","assets/drive/client-reel-2.webp","Client AI Reel 02","Brand Reel"],
  ["client-reel-3","assets/drive/client-reel-3.webp","Client AI Reel 03","Brand Reel"],
  ["client-reel-4","assets/ugc/client-reel-4.webp","Client AI Reel 04","Brand Reel"],
  ["client-reel-5","assets/drive/client-reel-5.webp","Amoha Herbals — AI UGC Reel 01","UGC Reel"],
  ["client-reel-6","assets/ugc/client-reel-6.webp","Amoha Herbals — AI UGC Reel 02","UGC Reel"],
  ["client-reel-7","assets/drive/client-reel-7.webp","Veripeers — AI UGC Reel","UGC Reel"],
  ["client-reel-8","assets/drive/client-reel-8.webp","Client UGC Reel 08","UGC Reel"],
  ["ai-film-1","assets/drive/ai-film-1.webp","Neon Horizon","Cinematic"],
  ["ai-film-2","assets/drive/ai-film-2.webp","Signal Drift","Concept"],
  ["ai-film-3","assets/drive/ai-film-3.webp","Brand Pulse","Brand Reel"],
  ["ai-film-4","assets/drive/ai-film-4.webp","Midnight Protocol","Cinematic"],
  ["ai-film-5","assets/ugc/ai-film-5.webp","Scroll Stopper","Social Ad"],
  ["ai-film-6","assets/ugc/ai-film-6.webp","Chrome Dreams","Concept"],
  ["ai-film-7","assets/ugc/ai-film-7.webp","Signal Bloom","Brand Reel"],
];

/* Testimonials from xplorevo.tech, lightly trimmed for length (meaning preserved) */
const TESTIMONIALS = [
  { img:"assets/clients/xplorevo.webp", name:"Xplorevo Pvt Ltd", role:"Partner Organization", text:"XTN strengthened our digital and execution capabilities — structured approach, technical clarity, and real commitment to quality delivery.", by:"Team Xplorevo" },
  { img:"assets/clients/ecell.webp", name:"E-Cell MESWCOE, Pune", role:"Innovation Partner", text:"XTN's technical guidance, platform structuring and event support added strong value to our ecosystem. Professional, student-driven execution.", by:"E-Cell Coordination Team, MESWCOE Pune" },
  { img:"assets/clients/dasvande.webp", name:"Dasvande Technologies", role:"Technology Client", text:"A seamless experience — strong expertise, structured execution, clear communication, and timely delivery aligned to our requirements.", by:"Team Dasvande Technologies" },
  { img:"assets/clients/gramintech.webp", name:"Gramintech Foundation", role:"Non-Profit Client", text:"XTN built us a structured, impactful digital presence that represents our mission clearly online. Commendable execution standards.", by:"Gramintech Foundation Team" },
  { img:"assets/clients/dairy.webp", name:"Dairy Dictionaries", role:"Platform Client", text:"A clean, performance-driven solution. Their UX and backend understanding streamlined our platform — responsive and focused on long-term scale.", by:"Management, Dairy Dictionaries" },
  { img:"assets/clients/learntech.webp", name:"LearnTech Counselling", role:"EdTech Client", text:"XTN turned our operational needs into a practical, user-friendly solution aligned with education consulting. A highly productive collaboration.", by:"LearnTech Counselling" },
  { img:"assets/clients/rebel.webp", name:"RebelMediaHQ", role:"Media & Marketing Client", text:"XTN understood our vision and delivered a modern, responsive website with clear communication throughout. Highly recommended for startups.", by:"Team RebelMediaHQ" },
];

/* ---------- 2) RENDER ---------- */
const escHtml = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const clientCard = c => c.url
  ? `<a href="${escHtml(c.url)}" target="_blank" rel="noopener" aria-label="${escHtml(c.name)} website"><img loading="lazy" decoding="async" src="${escHtml(c.img)}" alt="${escHtml(c.name)} logo"><span>${escHtml(c.name)}</span></a>`
  : `<div class="client-static"><img loading="lazy" decoding="async" src="${escHtml(c.img)}" alt="${escHtml(c.name)} logo"><span>${escHtml(c.name)}</span></div>`;
function renderClients(extra = []) {
  const added = Array.isArray(extra) ? extra.filter(c => c && c.name && c.img && c.url) : [];
  const cards = CLIENTS.concat(added).map(clientCard).join("");
  /* Duplicated once for the seamless left-to-right glide (CSS clientsGlide). */
  document.getElementById("clientsRow").innerHTML = cards + cards.replaceAll("<a ", '<a tabindex="-1" aria-hidden="true" ');
  const row = document.getElementById("clientsRow"); row.dataset.duplicated = "1"; glideTrack(row, 0.6);
}
/* "Our Clients" renders ONCE — in the band at the top of the page.
   Admin-added clients are loaded from the VPS CMS API below when available. */
renderClients();

/* Services render statically in index.html (stacked panels) from the SERVICES data above. */

/* Showcase: cards are duplicated once by the glide engine for a seamless loop.
   Each video has TWO sources: the local file first (fast, self-hosted), then the
   original hosted copy on harshu-graphics.netlify.app — so a deployment that is
   missing the local MP4s (e.g. straight from the GitHub repo, which cannot hold
   them via the API) still plays every video. */
const hostedSrc = f => f.startsWith("client-reel")
  ? `https://harshu-graphics.netlify.app/client-reels/${f}.mp4`
  : `https://harshu-graphics.netlify.app/films/${f}.mp4`;
function renderYtVideos() {
  document.getElementById("ytTrack").innerHTML = YT_VIDEOS.map(([id,t,c]) =>
    `<figure class="yt-card"><a class="yt-thumb" href="https://drive.google.com/file/d/${id}/view" target="_blank" rel="noopener" aria-label="Watch ${escHtml(t)}"><img loading="lazy" decoding="async" src="https://drive.google.com/thumbnail?id=${id}&sz=w640" alt="${escHtml(t)} thumbnail"><span class="yt-play"><i>▶</i></span></a><figcaption><strong>${escHtml(t)}</strong><span>${escHtml(c)}</span></figcaption></figure>`).join("");
}
renderYtVideos();
function renderVideos(extra = []) {
  const builtIn = VIDEOS.map(([f,p,t,c]) =>
    `<figure><video controls preload="none" poster="${p}"><source src="assets/ugc/${f}.mp4" type="video/mp4"><source src="${hostedSrc(f)}" type="video/mp4"></video><figcaption><strong>${t}</strong><span>${c}</span></figcaption></figure>`);
  const added = (Array.isArray(extra) ? extra : [])
    .filter(v => v && v.title && v.videoUrl)
    .map(v => `<figure><video controls preload="none" ${v.poster ? `poster="${escHtml(v.poster)}"` : ""}><source src="${escHtml(v.videoUrl)}"></video><figcaption><strong>${escHtml(v.title)}</strong><span>${escHtml(v.category || "UGC Reel")}</span></figcaption></figure>`);
  document.getElementById("showcaseTrack").innerHTML = builtIn.concat(added).join("");
}

const tStage = document.getElementById("tStage");
tStage.innerHTML = TESTIMONIALS.map((x,i) =>
  `<article class="t-slide ${i===0?"on":""}"><img loading="lazy" src="${x.img}" alt="${x.name} logo"><blockquote>“${x.text}”</blockquote><small>${x.name} — ${x.role} • ${x.by}</small></article>`).join("");

/* ---------- 3) MOTION ---------- */
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Mobile menu */
const nav = document.getElementById("mainNav"), toggle = document.getElementById("navToggle");
toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", open); });
nav.addEventListener("click", e => { if (e.target.tagName === "A") nav.classList.remove("open"); });

/* Scroll progress bar */
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById("scroll-progress").style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
}, { passive:true });

/* Showcase glide: gentle continuous left-to-right drift, seamless loop.
   Pauses on hover/focus/touch; only one video plays at a time. */
/* Auto-glide + finger/mouse drag with momentum: clients, UGC, YouTube */
function glideTrack(track, speed){
  if (!track || track.dataset.glide) return;
  track.dataset.glide = "1";
  if (!track.dataset.duplicated) {
    track.innerHTML += track.innerHTML.replaceAll("<video", '<video tabindex="-1" aria-hidden="true" data-clone="1"')
      .replaceAll('<a class="yt-thumb"', '<a tabindex="-1" aria-hidden="true" class="yt-thumb"');
    track.dataset.duplicated = "1";
  }
  let x = 0, vel = 0, paused = false, dragging = false, lastX = 0, moved = 0;
  const half = () => track.scrollWidth / 2;
  const wrap = () => { const h = half(); if (h > 0) { while (x <= -h) x += h; while (x > 0) x -= h; } };
  track.addEventListener("mouseenter", ()=>paused=true);
  track.addEventListener("mouseleave", ()=>{ paused=false; dragging=false; });
  track.addEventListener("focusin",  ()=>paused=true);
  track.addEventListener("focusout", ()=>paused=false);
  track.addEventListener("dragstart", e => e.preventDefault());
  track.addEventListener("pointerdown", e => { dragging = true; moved = 0; lastX = e.clientX; vel = 0; });
  track.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - lastX; lastX = e.clientX;
    x += dx; vel = dx; moved += Math.abs(dx); wrap();
    track.style.transform = `translateX(${x}px)`;
  });
  const endDrag = () => { dragging = false; };
  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("click", e => { if (moved > 8) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
  (function step(){
    if (!dragging) {
      if (Math.abs(vel) > 0.3) { x += vel; vel *= 0.95; }
      else if (!paused) x -= speed;
      wrap(); track.style.transform = `translateX(${x}px)`;
    }
    requestAnimationFrame(step);
  })();
  track.addEventListener("play", e => track.querySelectorAll("video").forEach(v => { if (v !== e.target) v.pause(); }), true);
}
let showcaseStarted = false;
function startShowcaseGlide(){
  if (showcaseStarted) return;
  showcaseStarted = true;
  glideTrack(document.getElementById("showcaseTrack"), 0.45);
  glideTrack(document.getElementById("ytTrack"), 0.55);
}
/* Load admin-added client logos / UGC from the VPS server. On static hosting
   (for example GitHub Pages) this request simply falls back to built-in content. */
(function loadCmsContent(){
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1800);
  fetch("api/cms", { headers:{ "Accept":"application/json" }, signal:controller.signal })
    .then(res => { if (!res.ok) throw new Error("CMS unavailable"); return res.json(); })
    .then(data => { renderClients(data.clients); renderVideos(data.ugc); })
    .catch(() => { renderVideos(); })
    .finally(() => { clearTimeout(timer); startShowcaseGlide(); });
})();

/* Flowchart: steps light up in turn, progress line fills with them.
   Starts when the section scrolls into view; loops continuously. */
(function(){
  const steps = document.querySelectorAll(".flow-step"), fill = document.getElementById("flowFill");
  if (!steps.length || !fill) return;
  if (reduced) { steps.forEach(s=>s.classList.add("on")); fill.style.width = "100%"; return; }
  let i = 0, timer = null;
  function tick(){
    steps.forEach((s,k)=>{ s.classList.toggle("on", k <= i); s.classList.toggle("current", k === i); });
    fill.style.width = ((i + 1) / steps.length) * 100 + "%";
    i = (i + 1) % steps.length;
  }
  function start(){ if (!timer) { tick(); timer = setInterval(tick, 1600); } }
  function stop(){ clearInterval(timer); timer = null; }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? start() : stop()), { threshold: 0.15 })
      .observe(document.getElementById("flow"));
  } else start();
})();

/* Reveal-on-scroll animation (services, Why Trust, photos, cells) */
(function(){
  const els = document.querySelectorAll(".reveal,.svc-card,.stack-panel,.cell,.section-head,.badges-row figure");
  els.forEach((el,i)=>{ el.classList.add("reveal"); el.style.transitionDelay = ((i % 3) * 90) + "ms"; });
  if (!("IntersectionObserver" in window)) { els.forEach(el=>el.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.04, rootMargin: "0px 0px -6% 0px" });
  els.forEach(el => io.observe(el));
})();

/* Efficiency: background videos play only while on screen. */
(function(){
  const vids = document.querySelectorAll(".hero-video,.band-video");
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { const pr = e.target.play(); if (pr) pr.catch(()=>{}); }
    else e.target.pause();
  }), { threshold: 0.05 });
  vids.forEach(v => io.observe(v));
})();

/* Testimonial slider */
(function(){
  const slides = () => tStage.querySelectorAll(".t-slide"); let cur = 0;
  function show(i){ slides().forEach(s=>s.classList.remove("on")); cur = (i + slides().length) % slides().length;
    slides()[cur].classList.add("on"); document.getElementById("tCount").textContent = `${cur+1} / ${slides().length}`; }
  document.getElementById("tNext").onclick = () => show(cur+1);
  document.getElementById("tPrev").onclick = () => show(cur-1);
  show(0); setInterval(()=>show(cur+1), 6000);
})();

/* ---------- 4) FORMS — functional delivery to xplorevostn@gmail.com ----------
   Route: FormSubmit AJAX endpoint. ONE-TIME owner step: the first submission
   triggers an activation email to xplorevostn@gmail.com — click "Activate"
   once and every later enquiry delivers automatically. On any failure we
   fall back to the visitor's mail app pre-addressed to the same inbox. */
async function deliverEnquiry(payload){
  const res = await fetch("https://formsubmit.co/ajax/xplorevostn@gmail.com", {
    method:"POST", headers:{ "Content-Type":"application/json", "Accept":"application/json" },
    body: JSON.stringify({ _subject:"New Enquiry — XTN Website", _template:"table", ...payload })
  });
  if (!res.ok) throw new Error("delivery failed");
}
function mailtoFallback(payload){
  const body = encodeURIComponent(Object.entries(payload).map(([k,v])=>`${k}: ${v}`).join("\n"));
  location.href = `mailto:xplorevostn@gmail.com?subject=${encodeURIComponent("New Enquiry — XTN Website")}&body=${body}`;
}

/* Start a Project / consultation form */
document.getElementById("consultForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target, data = Object.fromEntries(new FormData(form).entries());
  const btn = document.getElementById("submitBtn"), err = document.getElementById("formError");
  btn.disabled = true; btn.textContent = "Sending your enquiry…"; err.hidden = true;
  try {
    await deliverEnquiry({ _replyto: data.email, ...data });
    document.getElementById("successSummary").textContent =
      `Received: ${data.name} • ${data.email} • ${data.service}${data.budget ? " • Budget: " + data.budget : ""} — we will reply shortly.`;
    document.getElementById("formFields").hidden = true;
    document.getElementById("formSuccess").hidden = false;
    form.reset();
  } catch(_) { mailtoFallback(data); }
  btn.disabled = false; btn.textContent = "Request Consultation";
});
document.getElementById("againBtn").addEventListener("click", () => {
  document.getElementById("formSuccess").hidden = true;
  document.getElementById("formFields").hidden = false;
});

/* Be the Partner form — SAME delivery route to xplorevostn@gmail.com,
   subject "New Partner Application — XTN Website" (CAP / Tech / Sales / Service Provider). */
document.getElementById("partnerForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target, data = Object.fromEntries(new FormData(form).entries());
  const btn = document.getElementById("partnerBtn");
  btn.disabled = true; btn.textContent = "Sending your application…";
  try {
    await deliverEnquiry({ _subject:"New Partner Application — XTN Website", _replyto: data.email, ...data });
    document.getElementById("partnerFields").hidden = true;
    document.getElementById("partnerSuccess").hidden = false;
    form.reset();
  } catch(_) { mailtoFallback(data); }
  btn.disabled = false; btn.textContent = "Apply to Be a Partner";
});

/* AI Suite early sign-up (same delivery route) */
document.getElementById("aiForm").addEventListener("submit", async e => {
  e.preventDefault();
  const email = new FormData(e.target).get("email");
  try { await deliverEnquiry({ _subject:"AI Suite Early Sign-Up — XTN Website", email }); }
  catch(_) { mailtoFallback({ email }); return; }
  e.target.hidden = true; document.getElementById("aiNote").hidden = false;
});
