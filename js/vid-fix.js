/* GitHub Pages video fix (js/vid-fix.js)
   Same constraint as the images: the repo cannot hold real MP4s via the API,
   so on *.github.io ONLY this script loads assets/vid-data.js, decodes the
   embedded background videos and plays them from blob URLs. Everywhere else
   it does nothing — the real local files play. */
(function () {
  if (!/\.(github\.io|netlify\.app)$/.test(location.hostname)) return;
  var s = document.createElement("script");
  s.src = "assets/vid-data.js";
  s.onload = function () {
    var D = window.VID_DATA || {};
    document.querySelectorAll("video").forEach(function (v) {
      var key = null;
      v.querySelectorAll("source").forEach(function (so) {
        var k = so.getAttribute("src"); if (k && D[k]) key = k;
      });
      if (!key) return;
      fetch("data:video/mp4;base64," + D[key])
        .then(function (r) { return r.blob(); })
        .then(function (b) {
          v.removeAttribute("poster");
          v.src = URL.createObjectURL(b);
          v.load();
          if (v.hasAttribute("autoplay") || v.classList.contains("band-video") || v.classList.contains("hero-video")) {
            var tryPlay = function () { var pr = v.play(); if (pr) pr.catch(function () {}); };
            tryPlay();
            /* Below-the-fold background videos can be held back by the browser;
               nudge them again the moment they scroll into view. */
            if ("IntersectionObserver" in window) {
              var io = new IntersectionObserver(function (es) {
                es.forEach(function (e) { if (e.isIntersecting) { tryPlay(); io.disconnect(); } });
              }, { threshold: 0.05 });
              io.observe(v);
            }
          }
        })
        .catch(function () {});
    });
  };
  document.head.appendChild(s);
})();
