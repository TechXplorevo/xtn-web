/* Add-to-Home-Screen popup (js/a2hs.js)
   Shows ONCE per device: the choice is stored in localStorage, and the popup
   never appears again on that device — including when the site is already
   running as an installed app (standalone display mode). New devices (no
   stored flag) see it once, ~1.4s after load. */
(function () {
  var KEY = "xtn_a2hs_v1";
  function mark(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function marked() { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } }
  if (marked()) return;
  if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true) {
    mark("installed"); return;
  }
  var deferred = null;
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; });
  document.addEventListener("DOMContentLoaded", function () {
    var p = document.getElementById("a2hsPopup");
    if (!p) return;
    var hide = function () { p.hidden = true; };
    setTimeout(function () { p.hidden = false; }, 1400);
    document.getElementById("a2hsClose").addEventListener("click", function () { mark("dismissed"); hide(); });
    document.getElementById("a2hsLater").addEventListener("click", function () { mark("dismissed"); hide(); });
    document.getElementById("a2hsAdd").addEventListener("click", function () {
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function (c) {
          mark(c && c.outcome === "accepted" ? "installed" : "dismissed"); hide();
        });
        return;
      }
      var steps = document.getElementById("a2hsSteps");
      var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      steps.innerHTML = isIOS
        ? "On iPhone/iPad: tap the <strong>Share</strong> button in Safari, then <strong>Add to Home Screen</strong> — done, XTN sits on your home screen like an app."
        : "In your browser menu (<strong>\u22EE</strong>) tap <strong>Add to Home screen</strong> or <strong>Install app</strong> — done, XTN sits on your home screen like an app.";
      steps.hidden = false;
      this.textContent = "Got it";
      mark("instructed");
      this.onclick = hide;
    });
  });
})();
