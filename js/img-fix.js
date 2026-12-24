/* GitHub Pages image fix (js/img-fix.js)
   The GitHub API publishing route cannot store binary files, so the .webp files
   in the repo are placeholders that cannot decode. On *.github.io ONLY, this
   script loads assets/img-data.js and swaps every <img> source and <video>
   poster that has an embedded copy — including nodes the page scripts render
   later (MutationObserver). On every other host (Netlify, custom domain, local)
   it does nothing: the real image files are used. */
(function () {
  if (!/\.github\.io$/.test(location.hostname)) return;
  var s = document.createElement("script");
  s.src = /team\.html$/.test(location.pathname) ? "assets/team-data.js" : "assets/img-data.js";
  s.onload = function () {
    var D = window.IMG_DATA || {};
    function fixImg(im) { var k = im.getAttribute("src"); if (k && D[k]) im.src = D[k]; }
    function fixVideo(v) { var k = v.getAttribute("poster"); if (k && D[k]) v.setAttribute("poster", D[k]); }
    function scan(root) {
      if (root.tagName === "IMG") fixImg(root);
      if (root.tagName === "VIDEO") fixVideo(root);
      if (root.querySelectorAll) {
        root.querySelectorAll("img[src]").forEach(fixImg);
        root.querySelectorAll("video[poster]").forEach(fixVideo);
      }
    }
    scan(document);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); });
    }).observe(document.documentElement, { childList: true, subtree: true });
  };
  document.head.appendChild(s);
})();
