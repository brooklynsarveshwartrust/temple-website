/* Seva Samiti: residency gate → payment frequency + monthly amount (with total) → the Samiti's Google Form,
   pre-filled with those two answers (responses go to its linked Google Sheet). */
(function () {
  "use strict";
  var cfg = (window.SITE && window.SITE.seva) || {};
  var B = window.BSS;
  var gate = document.getElementById("gate"),
      plan = document.getElementById("plan"),
      reg = document.getElementById("reg"),
      notEligible = document.getElementById("not-eligible"),
      frame = document.getElementById("seva-gform"),
      link = document.getElementById("seva-gform-link");
  if (!gate || !reg || !frame) return;

  // Google Form question codes (from the form's "Get pre-filled link")
  var ENTRY_FREQ = "entry.496291690", ENTRY_AMT = "entry.506066496", MIN = 500;

  var formUrl = cfg.formUrl || frame.getAttribute("data-src").replace(/\?.*$/, "");
  if (link) link.href = formUrl;

  gate.addEventListener("click", function (e) {
    var b = e.target.closest("[data-resident]"); if (!b) return;
    var yes = b.getAttribute("data-resident") === "yes";
    notEligible.hidden = yes;
    if (yes) {
      gate.hidden = true;
      plan.hidden = false;
      plan.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  var amt = document.getElementById("plan-amt"),
      totalEl = document.getElementById("plan-total"),
      freqField = document.getElementById("plan-freq-field"),
      amtField = document.getElementById("plan-amt-field");

  function chosen() { return plan.querySelector('input[name="freq"]:checked'); }
  function amount() {
    var v = amt.value.replace(/[\s,₹]/g, "");
    return /^\d+$/.test(v) ? Number(v) : NaN;
  }
  function rupees(n) { return "₹" + n.toLocaleString("en-IN"); }

  function showTotal() {
    var f = chosen(), a = amount();
    if (!f || !(a >= MIN)) { totalEl.hidden = true; return; }
    var m = Number(f.getAttribute("data-months"));
    totalEl.innerHTML = B.tr("plan.t" + f.value.charAt(0))
      .replace("{t}", "<strong>" + rupees(a * m) + "</strong>")
      .replace("{a}", rupees(a)) +
      '<br><a href="contact.html#donate"><strong>' + B.esc(B.tr("plan.pay")) + "</strong></a>";
    totalEl.hidden = false;
  }

  plan.addEventListener("change", function () { freqField.classList.toggle("has-error", false); showTotal(); });
  amt.addEventListener("input", function () { amtField.classList.toggle("has-error", false); showTotal(); });
  document.addEventListener("langchange", showTotal);

  plan.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = chosen(), a = amount();
    freqField.classList.toggle("has-error", !f);
    amtField.classList.toggle("has-error", !(a >= MIN));
    if (!f || !(a >= MIN)) return;
    var prefill = formUrl + "?usp=pp_url&" + ENTRY_FREQ + "=" + encodeURIComponent(f.value) + "&" + ENTRY_AMT + "=" + a;
    frame.src = prefill + "&embedded=true";
    if (link) link.href = prefill;
    reg.hidden = false;
    reg.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
