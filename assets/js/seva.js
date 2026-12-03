/* Seva Samiti: residency gate, then show the Samiti's Google Form (responses go to its linked Google Sheet). */
(function () {
  "use strict";
  var cfg = (window.SITE && window.SITE.seva) || {};
  var gate = document.getElementById("gate"),
      reg = document.getElementById("reg"),
      notEligible = document.getElementById("not-eligible"),
      frame = document.getElementById("seva-gform"),
      link = document.getElementById("seva-gform-link");
  if (!gate || !reg || !frame) return;

  var formUrl = cfg.formUrl || frame.getAttribute("data-src").replace(/\?.*$/, "");
  if (link) link.href = formUrl;

  gate.addEventListener("click", function (e) {
    var b = e.target.closest("[data-resident]"); if (!b) return;
    var yes = b.getAttribute("data-resident") === "yes";
    notEligible.hidden = yes;
    reg.hidden = !yes;
    if (yes) {
      gate.hidden = true;
      if (frame.src === "about:blank" || !frame.src) frame.src = formUrl + "?embedded=true";
      reg.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
})();
