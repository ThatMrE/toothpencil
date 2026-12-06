// "Follow on Kickstarter" button wiring.
// ─────────────────────────────────────────────────────────────
// WHEN YOUR KICKSTARTER PRE-LAUNCH PAGE IS LIVE, paste its URL here:
const KICKSTARTER_URL = ""; // e.g. "https://www.kickstarter.com/projects/you/toothpencil"
// ─────────────────────────────────────────────────────────────
// Until that URL is set, every "Follow on Kickstarter" button safely
// sends people to the waitlist instead of a dead link, and shows a note.

(function () {
  const btns = document.querySelectorAll(".ks-follow");
  btns.forEach(function (a) {
    if (KICKSTARTER_URL) {
      a.setAttribute("href", KICKSTARTER_URL);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    } else {
      a.setAttribute("href", a.dataset.fallback || "subscribe.html#waitlist");
      const note = a.parentElement && a.parentElement.querySelector(".ks-pending");
      if (note) note.style.display = "block";
    }
  });
})();
