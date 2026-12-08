/* Feedback page: validates the form and sends it to the Apps Script (action "feedback"),
   which saves it in the bookings Sheet's "Feedback" tab and emails the Samiti. */
(function () {
  var B = window.BSS, form = document.getElementById("fb-form");
  if (!B || !form) return;
  function $(id) { return document.getElementById(id); }
  function bad(el) { var f = el.closest(".field"); f.classList.add("has-error"); return f; }

  function syncAnon() {
    var anon = form.anonymous.checked;
    $("fb-name-wrap").hidden = anon; $("fb-mobile-wrap").hidden = anon;
  }
  form.addEventListener("change", function (e) {
    if (e.target.name === "anonymous") syncAnon();
    var f = e.target.closest(".field"); if (f) f.classList.remove("has-error");
  });
  form.addEventListener("input", function (e) { var f = e.target.closest(".field"); if (f) f.classList.remove("has-error"); });

  var busy = false;
  form.addEventListener("submit", function (e) {
    e.preventDefault(); if (busy) return;
    form.querySelectorAll(".has-error").forEach(function (f) { f.classList.remove("has-error"); });
    $("fb-error").hidden = true;
    var anon = form.anonymous.checked, msg = form.message.value.trim(), errs = [];
    var resident = (form.querySelector('input[name="resident"]:checked') || {}).value || "";
    var type = (form.querySelector('input[name="type"]:checked') || {}).value || "";
    var mobile = anon ? "" : form.mobile.value.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    if (!resident) errs.push(bad(form.querySelector('input[name="resident"]')));
    if (!type) errs.push(bad(form.querySelector('input[name="type"]')));
    if (msg.length < 5) errs.push(bad(form.message));
    if (mobile && !/^[6-9]\d{9}$/.test(mobile)) errs.push(bad(form.mobile));
    if (errs.length) { errs[0].scrollIntoView({ behavior: "smooth", block: "center" }); return; }

    busy = true; var btn = $("fb-submit"), label = btn.textContent; btn.disabled = true; btn.textContent = B.tr("form.sending");
    B.apiPost({ action: "feedback", resident: resident, type: type, message: msg, anonymous: anon,
      name: anon ? "" : form.name.value.trim(), mobile: mobile, website: form.website.value, lang: B.lang })
      .then(function (r) {
        if (!r || !r.ok) throw new Error("server");
        form.hidden = true; $("fb-success").hidden = false; $("fb-success").focus();
      })
      .catch(function (err) {
        var box = $("fb-error");
        box.textContent = B.tr(err && err.message === "server" ? "bkerr.server" : "bkerr.network");
        box.hidden = false;
      })
      .then(function () { busy = false; btn.disabled = false; btn.textContent = label; });
  });

  $("fb-again").addEventListener("click", function () {
    form.reset(); syncAnon(); $("fb-success").hidden = true; form.hidden = false;
  });
})();
