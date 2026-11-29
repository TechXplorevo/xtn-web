/* Team flip cards (js/flip.js) — Razorpay-style 3D flip, adapted to CLICK/tap
   (hover does not exist on touch screens): tap a card to see the member's bio
   and links on the back; tap again to flip back. Links on the back still work —
   clicking one does not flip the card. Keyboard: Enter/Space toggles. */
(function () {
  function toggle(card) {
    var on = card.classList.toggle("flipped");
    card.setAttribute("aria-pressed", on ? "true" : "false");
  }
  document.querySelectorAll(".team-card").forEach(function (card) {
    card.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      toggle(card);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(card); }
    });
  });
})();
