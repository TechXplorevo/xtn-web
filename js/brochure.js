/* Corporate Brochure download that works on every host.
   On the VPS/Netlify the real PDF file is served; on GitHub Pages binary
   files cannot be published, so we lazy-load the embedded copy
   (assets/brochure-data.js) only when a visitor clicks download. */
(function () {
  function downloadBlob() {
    var b64 = window.XTN_BROCHURE_B64 || "";
    var bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    var a = document.createElement("a");
    a.href = url; a.download = "XTN-Corporate-Brochure.pdf";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  document.querySelectorAll('a[href$="XTN-Corporate-Brochure.pdf"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (!/\.(github\.io|netlify\.app)$/.test(location.hostname)) return; // real file elsewhere
      e.preventDefault();
      if (window.XTN_BROCHURE_B64) { downloadBlob(); return; }
      var s = document.createElement("script");
      s.src = "assets/brochure-data.js";
      s.onload = downloadBlob;
      s.onerror = function () { location.href = link.href; };
      document.head.appendChild(s);
    });
  });
})();
