/* Puja booking page: seva choice → calendar (live from Google Sheet) → slot → details → confirmation; online cancel. */
(function () {
  "use strict";
  var B = window.BSS, S = window.SITE || {};
  if (!B || !document.getElementById("bk-card")) return;
  var $ = function (id) { return document.getElementById(id); };

  var SEVAS = ["mahabhishek", "shringar", "prasad"];
  var SLOT_START = { "08:00": "08:00", "16:30": "16:30", "17:00": "17:00", "day": "06:00", "sundarkand": "17:30" };
  var state = { seva: null, data: null, month: null, date: null, slot: null, loading: false, error: false };

  function slotLabel(s) {
    if (s === "day") return B.tr("slot.day");
    if (s === "sundarkand") return B.tr("slot.sk");
    return B.fmtTime(s);
  }
  function sevaName(s) { return B.tr("seva." + s + "N"); }
  function prettyDate(ymd) { return B.fmtDate(B.istDate(ymd, "12:00"), { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
  function waLink(text) { return B.waHref(text) || "contact.html#contact"; }

  /* ---------------- Static bits ---------------- */
  function renderStatic() {
    $("bk-dakshina").textContent = B.pick((S.booking || {}).dakshina) || B.tr("bk.dakDefault");
    $("samagri-list").innerHTML = (S.samagri || []).map(function (x) { return "<li>" + B.esc(B.pick(x)) + "</li>"; }).join("");
    $("bk-offline-wa").href = waLink(B.tr("bk.waMsg"));
  }

  /* ---------------- Seva choice ---------------- */
  function pickSeva(seva, scroll) {
    if (SEVAS.indexOf(seva) < 0) return;
    state.seva = seva; state.date = null; state.slot = null; state.data = null; state.month = null;
    document.querySelectorAll(".seva-opt").forEach(function (b) { b.setAttribute("aria-checked", String(b.getAttribute("data-seva") === seva)); });
    $("showname-wrap").hidden = seva === "mahabhishek";
    hide($("bk-success")); $("bk-flow").hidden = false;
    renderSlots(); renderForm();
    try { history.replaceState(null, "", "#" + seva); } catch (e) {}
    if (!B.bookingUrl()) { $("bk-offline").hidden = false; $("bk-flow").hidden = true; return; }
    load();
    if (scroll) $("bk-card").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("seva-pick").addEventListener("click", function (e) {
    var b = e.target.closest(".seva-opt"); if (b) pickSeva(b.getAttribute("data-seva"), true);
  });

  /* ---------------- Availability ---------------- */
  function load() {
    var seva = state.seva;
    state.loading = true; state.error = false; renderCal();
    B.api({ action: "availability", seva: seva }).then(function (d) {
      if (seva !== state.seva) return;
      if (!d || !d.ok) throw new Error("bad");
      state.data = d; state.loading = false;
      if (!state.month) state.month = d.earliest.slice(0, 7);
      if (state.date && !(d.days[state.date] && freeSlots(state.date).length)) { state.date = null; state.slot = null; }
      renderCal(); renderSlots(); renderForm();
    }).catch(function () {
      if (seva !== state.seva) return;
      state.loading = false; state.error = true; renderCal();
    });
  }
  function freeSlots(ymd) {
    var d = state.data && state.data.days[ymd];
    return d && !d.blocked ? d.slots.filter(function (s) { return s.free; }) : [];
  }

  /* ---------------- Calendar ---------------- */
  function monthAdd(ym, n) {
    var y = +ym.slice(0, 4), m = +ym.slice(5, 7) - 1 + n;
    y += Math.floor(m / 12); m = ((m % 12) + 12) % 12;
    return y + "-" + ("0" + (m + 1)).slice(-2);
  }
  function renderCal() {
    var el = $("cal");
    if (!state.seva) { el.innerHTML = '<p class="muted center">' + B.esc(B.tr("cal.pickSeva")) + "</p>"; return; }
    if (state.loading) { el.innerHTML = '<p class="muted center cal-msg">⏳ ' + B.esc(B.tr("cal.loading")) + "</p>"; return; }
    if (state.error) {
      el.innerHTML = '<div class="notice notice--err center">' + B.esc(B.tr("cal.error")) +
        '<div class="btn-row btn-row--center mt-2"><button type="button" class="btn btn--sm" id="cal-retry">' + B.esc(B.tr("cal.retry")) + '</button>' +
        '<a class="btn btn--sm btn--ghost" target="_blank" rel="noopener" href="' + B.esc(waLink(B.tr("bk.waMsg"))) + '">💬 WhatsApp</a></div></div>';
      $("cal-retry").onclick = load; return;
    }
    var d = state.data, ym = state.month, first = d.earliest.slice(0, 7), last = d.latest.slice(0, 7);
    var y = +ym.slice(0, 4), m = +ym.slice(5, 7);
    var firstDow = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(), days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    var monthName = B.fmtDate(B.istDate(ym + "-15", "12:00"), { month: "long", year: "numeric" });
    var wk = [];
    for (var i = 0; i < 7; i++) wk.push(B.fmtDate(B.istDate("2027-01-0" + (3 + i), "12:00"), { weekday: "short" })); // 3 Jan 2027 = Sunday
    var html = '<div class="cal__head">' +
      '<button type="button" class="icon-btn" data-nav="-1" aria-label="' + B.esc(B.tr("cal.prev")) + '"' + (ym <= first ? " disabled" : "") + ">‹</button>" +
      '<strong class="cal__month">' + B.esc(monthName) + "</strong>" +
      '<button type="button" class="icon-btn" data-nav="1" aria-label="' + B.esc(B.tr("cal.next")) + '"' + (ym >= last ? " disabled" : "") + ">›</button></div>" +
      '<div class="cal__grid" role="grid">' + wk.map(function (w) { return '<span class="cal__dow" role="columnheader">' + B.esc(w) + "</span>"; }).join("");
    for (var b = 0; b < firstDow; b++) html += '<span class="cal__blank"></span>';
    var any = false;
    for (var day = 1; day <= days; day++) {
      var ymd = ym + "-" + ("0" + day).slice(-2), info = d.days[ymd], cls = "off", label = "", title = "", disabled = true;
      if (info) {
        if (info.blocked) { cls = "off"; label = B.tr("cal.closed"); title = info.reason || ""; }
        else {
          var free = info.slots.filter(function (s) { return s.free; }).length;
          if (!free) { cls = "full"; label = B.tr("cal.fullShort"); }
          else { disabled = false; any = true; cls = free < info.slots.length ? "part" : "free";
                 label = info.slots.length > 1 ? B.fmt(B.tr("cal.left"), { n: free }) : B.tr("cal.freeShort"); }
        }
      }
      var num = B.fmtDate(B.istDate(ymd, "12:00"), { day: "numeric" });
      html += '<button type="button" class="cal__day cal__day--' + cls + (state.date === ymd ? " is-selected" : "") + '" data-date="' + ymd + '"' +
        (disabled ? " disabled" : "") + ' aria-pressed="' + (state.date === ymd) + '" aria-label="' + B.esc(prettyDate(ymd) + (label ? " — " + label : "")) + '"' +
        (title ? ' title="' + B.esc(title) + '"' : "") + '><span class="cal__num">' + B.esc(num) + "</span>" +
        (info ? '<span class="cal__lbl">' + B.esc(label) + "</span>" : "") + "</button>";
    }
    html += "</div>";
    if (!Object.keys(d.days).some(function (k) { return freeSlots(k).length; })) html += '<p class="notice notice--info center">' + B.esc(B.tr("cal.none")) + "</p>";
    else if (!any) html += '<p class="small muted center mt-1">' + B.esc(B.tr("cal.tryNext")) + "</p>";
    el.innerHTML = html;
  }
  $("cal").addEventListener("click", function (e) {
    var nav = e.target.closest("[data-nav]");
    if (nav && !nav.disabled) { state.month = monthAdd(state.month, +nav.getAttribute("data-nav")); renderCal(); return; }
    var c = e.target.closest(".cal__day"); if (!c || c.disabled) return;
    state.date = c.getAttribute("data-date");
    var fs = freeSlots(state.date);
    state.slot = fs.length === 1 ? fs[0].time : null;
    renderCal(); renderSlots(); renderForm();
    var target = state.slot ? $("bk-form") : $("slot-wrap");
    setTimeout(function () { target.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 60);
  });

  /* ---------------- Slots ---------------- */
  function renderSlots() {
    var wrap = $("slot-wrap"), info = state.date && state.data && state.data.days[state.date];
    if (!info || state.seva !== "mahabhishek" || info.slots.length < 2) { wrap.hidden = true; return; }
    wrap.hidden = false;
    $("slot-pick").innerHTML = info.slots.map(function (s) {
      return '<button type="button" class="slot" role="radio" data-slot="' + s.time + '" aria-checked="' + (state.slot === s.time) + '"' + (s.free ? "" : " disabled") + ">" +
        '<strong>' + B.esc(slotLabel(s.time)) + "</strong><span>" + B.esc(B.tr(s.free ? "slot.free" : "slot.booked")) + "</span></button>";
    }).join("");
  }
  $("slot-pick").addEventListener("click", function (e) {
    var b = e.target.closest(".slot"); if (!b || b.disabled) return;
    state.slot = b.getAttribute("data-slot"); renderSlots(); renderForm();
    setTimeout(function () { $("bk-form").scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 60);
  });

  /* ---------------- Form ---------------- */
  var form = $("bk-form");
  function renderForm() {
    var ready = state.seva && state.date && state.slot;
    form.hidden = !ready;
    if (ready) $("bk-summary").innerHTML = "✓ <strong>" + B.esc(sevaName(state.seva)) + "</strong> — " + B.esc(prettyDate(state.date)) + ", " + B.esc(slotLabel(state.slot));
  }
  form.addEventListener("change", function (e) {
    if (e.target.name === "res") {
      var soc = form.res.value === "society";
      $("place-society").hidden = !soc; $("place-outside").hidden = soc;
    }
    if (e.target.name === "occasion") $("occ-other-wrap").hidden = form.occasion.value !== "Other";
    var f = e.target.closest(".field"); if (f) f.classList.remove("has-error");
  });
  form.addEventListener("input", function (e) { var f = e.target.closest(".field"); if (f) f.classList.remove("has-error"); });

  function mobileOk(v) { var m = v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, ""); return /^[6-9]\d{9}$/.test(m) ? m : ""; }
  function bad(input) { var f = input.closest(".field"); f.classList.add("has-error"); return f; }

  var busy = false;
  form.addEventListener("submit", function (e) {
    e.preventDefault(); if (busy) return;
    form.querySelectorAll(".has-error").forEach(function (f) { f.classList.remove("has-error"); });
    $("bk-error").hidden = true;
    var errs = [], name = form.elements.fullname.value.trim(), mobile = mobileOk(form.mobile.value), email = form.email.value.trim();
    var soc = form.res.value === "society", place = soc ? form.flat.value.trim() : form.city.value.trim();
    if (name.length < 3) errs.push(bad(form.elements.fullname));
    if (!mobile) errs.push(bad(form.mobile));
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errs.push(bad(form.email));
    if (!place) errs.push(bad(soc ? form.flat : form.city));
    if (!form.agree.checked) errs.push(bad(form.agree));
    if (errs.length) { var i = errs[0].querySelector("input,select"); if (i) i.focus(); return; }
    var occ = form.occasion.value === "Other" ? (form.occOther.value.trim() || "Other") : form.occasion.value;
    var payload = { action: "book", seva: state.seva, date: state.date, slot: state.slot, name: name, mobile: mobile, email: email,
      occasion: occ, place: (soc ? "Brooklyn Society " : "") + place, showName: state.seva !== "mahabhishek" && form.showName.checked,
      website: form.website.value, lang: B.lang };
    busy = true; var btn = $("bk-submit"); btn.disabled = true; btn.textContent = B.tr("form.sending");
    B.apiPost(payload).then(function (r) {
      if (r && r.ok) return success(r, payload);
      showError((r && r.error) || "server");
      if (r && (r.error === "slot_taken" || r.error === "blocked_date" || r.error === "out_of_window")) { state.date = null; state.slot = null; load(); renderSlots(); renderForm(); }
    }).catch(function () { showError("network"); })
      .then(function () { busy = false; btn.disabled = false; btn.textContent = B.tr("bk.submit"); });
  });
  function showError(code) {
    var key = { slot_taken: "bkerr.taken", blocked_mobile: "bkerr.blocked", too_many: "bkerr.many", out_of_window: "bkerr.window",
                blocked_date: "bkerr.closed", invalid: "bkerr.invalid", network: "bkerr.network" }[code] || "bkerr.server";
    var box = $("bk-error");
    box.innerHTML = B.esc(B.tr(key)) + ' <a target="_blank" rel="noopener" href="' + B.esc(waLink(B.tr("bk.waMsg"))) + '">💬 ' + B.esc(B.tr("cx.wa")) + "</a>";
    box.hidden = false; box.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* ---------------- Success ---------------- */
  function hide(el) { el.hidden = true; }
  function success(r, p) {
    var when = prettyDate(p.date) + ", " + slotLabel(p.slot);
    $("bk-ref").textContent = r.id;
    $("bk-ok-when").innerHTML = "<strong>" + B.esc(sevaName(p.seva)) + "</strong> — " + B.esc(when);
    $("bk-ok-samagri").hidden = p.seva !== "mahabhishek";
    $("bk-ok-cal").href = B.gcalLink({ date: p.date, time: SLOT_START[p.slot],
      name: { en: sevaName(p.seva) + " (" + r.id + ")" }, desc: { en: B.tr("bk.calDesc") } });
    $("bk-ok-wa").href = waLink(B.fmt(B.tr("bk.okWaMsg"), { id: r.id, seva: sevaName(p.seva), when: when, name: p.name }));
    $("bk-flow").hidden = true; $("bk-success").hidden = false;
    form.reset(); $("place-society").hidden = false; $("place-outside").hidden = true; $("occ-other-wrap").hidden = true;
    state.date = null; state.slot = null; state.data = null;
    $("bk-success").focus(); $("bk-success").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  $("bk-again").addEventListener("click", function () { pickSeva(state.seva, true); });

  /* ---------------- Cancel ---------------- */
  var cx = $("cx-form");
  cx.addEventListener("input", function (e) { var f = e.target.closest(".field"); if (f) f.classList.remove("has-error"); });
  cx.addEventListener("submit", function (e) {
    e.preventDefault();
    var id = cx.elements.bookingId.value.trim().toUpperCase(), mobile = mobileOk(cx.mobile.value), res = $("cx-result");
    cx.querySelectorAll(".has-error").forEach(function (f) { f.classList.remove("has-error"); });
    if (!/^BK-?\d{1,6}$/.test(id)) { bad(cx.elements.bookingId); cx.elements.bookingId.focus(); return; }
    if (!mobile) { bad(cx.mobile); cx.mobile.focus(); return; }
    if (!/^BK-/.test(id)) id = "BK-" + id.slice(2);
    if (!B.bookingUrl()) { res.className = "notice notice--info"; res.textContent = B.tr("cx.offline"); res.hidden = false; return; }
    var btn = $("cx-submit"); btn.disabled = true;
    B.apiPost({ action: "cancel", id: id, mobile: mobile }).then(function (r) {
      var ok = r && r.ok, key = ok ? "cx.ok" : ({ not_found: "cx.notFound", too_late: "cx.late", not_active: "cx.inactive" }[r && r.error] || "bkerr.server");
      res.className = "notice " + (ok ? "notice--ok" : "notice--err");
      res.innerHTML = B.esc(B.fmt(B.tr(key), { id: id })) + (ok ? "" : ' <a target="_blank" rel="noopener" href="' + B.esc(waLink(B.fmt(B.tr("cx.waMsg"), { id: id }))) + '">💬 ' + B.esc(B.tr("cx.wa")) + "</a>");
      res.hidden = false;
      if (ok) { cx.reset(); if (state.seva) load(); }
    }).catch(function () {
      res.className = "notice notice--err"; res.textContent = B.tr("bkerr.network"); res.hidden = false;
    }).then(function () { btn.disabled = false; });
  });

  /* ---------------- Language & boot ---------------- */
  document.addEventListener("langchange", function () { renderStatic(); renderCal(); renderSlots(); renderForm(); });
  window.addEventListener("hashchange", function () {
    var h = (location.hash || "").slice(1);
    if (SEVAS.indexOf(h) > -1 && h !== state.seva) pickSeva(h, true);
  });
  renderStatic();
  if (!B.bookingUrl()) { $("bk-offline").hidden = false; $("bk-flow").hidden = true; }
  var fromHash = (location.hash || "").slice(1);
  if (SEVAS.indexOf(fromHash) > -1) pickSeva(fromHash, false); else renderCal();
})();
