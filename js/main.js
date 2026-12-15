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

/* Testimonials: verbatim, with the role labels published on xplorevo.tech */
const TESTIMONIALS = [
  { img:"assets/clients/xplorevo.webp", name:"Xplorevo Pvt Ltd", role:"Partner Organization", text:"XTN XplorevoTech Network has been instrumental in strengthening the digital and execution capabilities of Xplorevo initiatives. Their structured approach, technical clarity, and commitment to quality delivery reflect a strong foundation of innovation and leadership.", by:"Team Xplorevo" },
  { img:"assets/clients/ecell.webp", name:"E-Cell MESWCOE, Pune", role:"Innovation Partner", text:"XTN has played a vital role in supporting our innovation and entrepreneurial initiatives. Their technical guidance, platform structuring, and event coordination support added strong value to our ecosystem. We appreciate their professionalism and student-driven execution model.", by:"E-Cell Coordination Team, MESWCOE Pune" },
  { img:"assets/clients/dasvande.webp", name:"Dasvande Technologies", role:"Technology Client", text:"Working with XTN XplorevoTech Network was a seamless experience. Their team demonstrated strong technical expertise, structured execution, and clear communication throughout the project lifecycle. The delivery was timely and aligned perfectly with our business requirements.", by:"Team Dasvande Technologies" },
  { img:"assets/clients/gramintech.webp", name:"Gramintech Foundation", role:"Non-Profit Client", text:"The XTN team delivered a structured and impactful digital presence for our organization. Their approach combined technology with clarity, ensuring our mission and activities were effectively represented online. Their support and execution standards were commendable.", by:"Gramintech Foundation Team" },
  { img:"assets/clients/dairy.webp", name:"Dairy Dictionaries", role:"Platform Client", text:"XTN provided us with a clean, well-structured, and performance-driven digital solution. Their understanding of user experience and backend architecture helped us streamline our platform effectively. The team was responsive, detail-oriented, and focused on long-term scalability.", by:"Management, Dairy Dictionaries" },
  { img:"assets/clients/learntech.webp", name:"LearnTech Counselling", role:"EdTech Client", text:"XTN understood our operational needs and transformed them into a practical, user-friendly digital solution. Their ability to align technology with educational consulting requirements made the collaboration highly productive. We look forward to continued association.", by:"LearnTech Counselling" },
  { img:"assets/clients/rebel.webp", name:"RebelMediaHQ", role:"Media & Marketing Client", text:"Working with Xplorevo Tech Network (XTN) was a seamless experience. Their team understood our vision, delivered a modern and responsive website, and maintained clear communication throughout the project. We highly recommend XTN for startups looking for reliable technology partners.", by:"Team RebelMediaHQ" },
];

/* ---------- 2) RENDER ---------- */
const escHtml = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const clientCard = c => c.url
  ? `<a href="${escHtml(c.url)}" target="_blank" rel="noopener" aria-label="${escHtml(c.name)} website"><img loading="lazy" decoding="async" src="${escHtml(c.img)}" alt="${escHtml(c.name)} logo"><span>${escHtml(c.name)}</span></a>`
  : `<div class="client-static"><img loading="lazy" decoding="async" src="${escHtml(c.img)}" alt="${escHtml(c.name)} logo"><span>${escHtml(c.name)}</span></div>`;
function renderClients(extra = []) {
  const added = Array.isArray(extra) ? extra.filter(c => c && c.name && c.img && c.url) : [];
  document.getElementById("clientsRow").innerHTML = CLIENTS.concat(added).map(clientCard).join("");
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
let showcaseStarted = false;
function startShowcaseGlide(){
  if (showcaseStarted) return;
  showcaseStarted = true;
  const track = document.getElementById("showcaseTrack");
  track.innerHTML += track.innerHTML.replaceAll("<video", '<video tabindex="-1" aria-hidden="true" data-clone="1"'); // seamless second half
  if (reduced) return;
  let x = 0, paused = false;
  const half = () => track.scrollWidth / 2;
  track.addEventListener("mouseenter", ()=>paused=true);
  track.addEventListener("mouseleave", ()=>paused=false);
  track.addEventListener("touchstart", ()=>paused=true, { passive:true });
  track.addEventListener("focusin",  ()=>paused=true);
  track.addEventListener("focusout", ()=>paused=false);
  (function step(){ if (!paused) { x -= 0.45; if (-x >= half()) x = 0; track.style.transform = `translateX(${x}px)`; } requestAnimationFrame(step); })();
  track.addEventListener("play", e => track.querySelectorAll("video").forEach(v => { if (v !== e.target) v.pause(); }), true);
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

/* Flowchart: steps light up in turn, progress line fills with them */
(function(){
  const steps = document.querySelectorAll(".flow-step"), fill = document.getElementById("flowFill");
  let i = 0;
  function tick(){ steps.forEach((s,k)=>s.classList.toggle("on", k <= i));
    fill.style.width = ((i + 1) / steps.length) * 100 + "%"; i = (i + 1) % steps.length; }
  tick(); if (!reduced) setInterval(tick, 2100);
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
