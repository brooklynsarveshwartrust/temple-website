/* =========================================================================
   Brooklyn Sarveshwar Shivalay — shared site script
   - Injects the common header, ticker, footer and mobile action bar
   - English / हिंदी / मराठी switching (strings in i18n.js)
   - Live "open now" status, countdowns, festivals, gallery, videos, donate
   Content comes from config.js (window.SITE). Nothing here needs editing
   for normal content updates.
   ========================================================================= */
(function () {
  "use strict";

  var S = window.SITE || {};
  var DICT = window.I18N || { en: {}, hi: {}, mr: {} };
  var TZ = "Asia/Kolkata";
  var LOCALES = { en: "en-IN", hi: "hi-IN", mr: "mr-IN" };
  var LANGS = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिंदी" },
    { code: "mr", label: "मराठी" }
  ];
  var NAV = [
    { id: "home", href: "index.html", key: "nav.home" },
    { id: "history", href: "history.html", key: "nav.history", off: true },     // off: hidden from menus for now (page still exists)
    { id: "members", href: "members.html", key: "nav.members" },
    { id: "deities", href: "deities.html", key: "nav.deities" },
    { id: "timings", href: "timings.html", key: "nav.timings" },
    { id: "mahashivratri", href: "mahashivratri.html", key: "nav.msr" },
    { id: "gallery", href: "gallery.html", key: "nav.gallery", off: true },
    { id: "videos", href: "videos.html", key: "nav.videos" },
    { id: "aarti", href: "aarti.html", key: "nav.aarti" },
    { id: "seva", href: "seva.html", key: "nav.seva" },
    { id: "booking", href: "booking.html", key: "nav.booking" },
    { id: "contact", href: "contact.html", key: "nav.contact" },
    { id: "feedback", href: "feedback.html", key: "nav.feedback", footerOnly: true }   // footerOnly: footer links, not the top menu
  ];

  /* ---------------- Language ---------------- */
  var lang = "en";
  try { lang = localStorage.getItem("bss-lang") || ""; } catch (e) { lang = ""; }
  var urlLang = (location.search.match(/[?&]lang=(en|hi|mr)\b/) || [])[1];
  if (urlLang) { lang = urlLang; try { localStorage.setItem("bss-lang", lang); } catch (e) {} }
  if (!DICT[lang] && lang !== "en") {
    var nav = (navigator.language || "en").slice(0, 2);
    lang = nav === "hi" || nav === "mr" ? nav : "en";
  }

  function tr(key) {
    return (DICT[lang] && DICT[lang][key]) || (DICT.en && DICT.en[key]) || "";
  }
  function pick(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.en || "";
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) { return vars && vars[k] != null ? vars[k] : ""; });
  }

  /* ---------------- Time helpers (always India time) ---------------- */
  function istParts(date) {
    var p = new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit", weekday: "short", hour12: false
    }).formatToParts(date || new Date());
    var o = {};
    p.forEach(function (x) { o[x.type] = x.value; });
    var dows = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, min: +o.minute, dow: dows[o.weekday] };
  }
  // Absolute Date for an India-time wall clock date "YYYY-MM-DD" + "HH:MM"
  function istDate(ymd, hm) {
    var a = ymd.split("-").map(Number), b = (hm || "00:00").split(":").map(Number);
    return new Date(Date.UTC(a[0], a[1] - 1, a[2], b[0], b[1]) - 330 * 60000);
  }
  function toMin(hm) { var b = hm.split(":").map(Number); return b[0] * 60 + b[1]; }
  function fmtDate(date, opts) {
    var o = Object.assign({ timeZone: TZ }, opts || { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    return new Intl.DateTimeFormat(LOCALES[lang], o).format(date);
  }
  function fmtTime(hm) {
    var d = istDate("2026-01-01", hm);
    return new Intl.DateTimeFormat(LOCALES[lang], { timeZone: TZ, hour: "numeric", minute: "2-digit", hour12: true }).format(d);
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymd(y, m, d) { return y + "-" + pad(m) + "-" + pad(d); }

  function lastSaturday(y, m) { // m: 1-12
    var last = new Date(Date.UTC(y, m, 0));
    var diff = (last.getUTCDay() + 1) % 7;
    return ymd(y, m, last.getUTCDate() - diff);
  }
  function nextSundarkand() {
    var sk = S.sundarkand || { startTime: "17:30", endTime: "20:30" };
    var n = istParts(), now = new Date();
    var y = n.y, m = n.m;
    for (var i = 0; i < 3; i++) {
      var day = lastSaturday(y, m);
      if (istDate(day, sk.endTime) > now) {
        return {
          date: day, time: sk.startTime, end: sk.endTime, icon: "🚩", recurring: true,
          name: { en: "Shri Hanuman Ji Sundarkand Path", hi: "श्री हनुमान जी सुंदरकांड पाठ", mr: "श्री हनुमान सुंदरकांड पाठ" },
          desc: { en: "Last Saturday of every month · followed by Maha Aarti & Mahaprasad", hi: "हर माह का अंतिम शनिवार · तत्पश्चात महाआरती व महाप्रसाद", mr: "दर महिन्याचा शेवटचा शनिवार · त्यानंतर महाआरती व महाप्रसाद" }
        };
      }
      m++; if (m > 12) { m = 1; y++; }
    }
  }
  function upcomingEvents(includeSundarkand) {
    var now = new Date();
    var list = (S.festivals || []).filter(function (f) {
      return istDate(f.date, "23:59") > now;
    }).slice();
    if (includeSundarkand) { var sk = nextSundarkand(); if (sk) list.push(sk); }
    list.sort(function (a, b) { return istDate(a.date, a.time) - istDate(b.date, b.time); });
    return list;
  }
  function gcalLink(ev) {
    var start = istDate(ev.date, ev.time || "06:00");
    var end = ev.end ? istDate(ev.date, ev.end) : new Date(start.getTime() + 3 * 3600000);
    function z(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    return "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(pick(ev.name) + " — " + pick(S.name)) +
      "&dates=" + z(start) + "/" + z(end) +
      "&details=" + encodeURIComponent(pick(ev.desc)) +
      "&location=" + encodeURIComponent(pick(S.name) + ", " + pick(S.address)) +
      "&ctz=" + TZ;
  }

  /* ---------------- Contact helpers ---------------- */
  function telHref() { return S.phone ? "tel:+" + S.phone.replace(/\D/g, "") : ""; }
  function waHref(text) {
    var n = (S.whatsapp || S.phone || "").replace(/\D/g, "");
    return n ? "https://wa.me/" + n + (text ? "?text=" + encodeURIComponent(text) : "") : "";
  }
  function prettyPhone(n) {
    n = (n || "").replace(/\D/g, "");
    if (n.length === 12 && n.indexOf("91") === 0) return "+91 " + n.slice(2, 7) + " " + n.slice(7);
    return n ? "+" + n : "";
  }
  function mapsDir() { return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(S.mapQuery || pick(S.address)); }
  function mapsEmbed() { return "https://maps.google.com/maps?q=" + encodeURIComponent(S.mapQuery || pick(S.address)) + "&z=16&output=embed"; }

  /* ---------------- Layout injection ---------------- */
  var page = document.body.getAttribute("data-page") || "";

  function buildTicker() {
    var sk = nextSundarkand();
    var skText = sk ? fmtDate(istDate(sk.date, sk.time), { weekday: "long", day: "numeric", month: "long" }) : "";
    var items = (S.announcements || []).map(function (a) {
      var txt = esc(fmt(pick(a.text), { sundarkand: skText }));
      return '<span class="ticker__item">' + (a.link ? '<a href="' + esc(a.link) + '">' + txt + "</a>" : txt) + "</span>";
    }).join("");
    return '<div class="ticker__track">' + items + "</div>";
  }

  function buildHeader() {
    var links = NAV.filter(function (n) { return !n.off && !n.footerOnly; }).map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + ">" + esc(tr(n.key)) + "</a></li>";
    }).join("");
    var langs = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l.code + '" aria-pressed="' + (l.code === lang) + '" lang="' + l.code + '">' + l.label + "</button>";
    }).join("");
    return '' +
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html" aria-label="' + esc(pick(S.name)) + '">' +
          '<img src="assets/img/logo.svg" alt="" width="46" height="46">' +
          '<span class="brand__text"><span class="brand__name">' + esc(pick(S.name)) + '</span>' +
          '<span class="brand__tag">' + esc(tr("brand.tag")) + "</span></span>" +
        "</a>" +
        '<nav class="main-nav" id="main-nav" aria-label="' + esc(tr("nav.label")) + '"><ul>' + links + "</ul></nav>" +
        '<div class="header-tools">' +
          '<div class="lang-switch" role="group" aria-label="Language / भाषा">' + langs + "</div>" +
          '<button class="nav-toggle" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="' + esc(tr("nav.menu")) + '"><span></span></button>' +
        "</div>" +
      "</div>";
  }

  // Darshan hours grouped by audience: [{label, times}] — residents first, then non-residents
  function darshanGroups() {
    var ss = S.sessions || [];
    var res = ss.map(function (s) { return fmtTime(s.open) + " – " + fmtTime(s.close); }).join(" · ");
    var pub = ss.filter(function (s) { return s.publicOpen; }).map(function (s) { return fmtTime(s.publicOpen) + " – " + fmtTime(s.publicClose); }).join(" · ");
    return pub ? [{ label: tr("ses.residentsShort"), times: res }, { label: tr("ses.publicShort"), times: pub }]
               : ss.map(function (s) { return { label: pick(s.name), times: fmtTime(s.open) + " – " + fmtTime(s.close) }; });
  }

  function buildFooter() {
    var quick = NAV.filter(function (n) { return !n.off; }).map(function (n) { return '<li><a href="' + n.href + '">' + esc(tr(n.key)) + "</a></li>"; }).join("");
    var sessions = darshanGroups().map(function (g) {
      return "<li>" + esc(g.label) + ": <strong>" + g.times + "</strong></li>";
    }).join("");
    var soc = S.social || {};
    var socials = [
      ["youtube", "▶", "YouTube"], ["instagram", "◎", "Instagram"], ["facebook", "f", "Facebook"], ["whatsappChannel", "✆", "WhatsApp"]
    ].filter(function (x) { return soc[x[0]]; }).map(function (x) {
      return '<a href="' + esc(soc[x[0]]) + '" target="_blank" rel="noopener" aria-label="' + x[2] + '">' + x[1] + "</a>";
    }).join("");
    var phone = S.phone ? '<li>📞 <a href="' + telHref() + '">' + prettyPhone(S.phone) + "</a></li>" : "";
    return '' +
      '<div class="container footer-grid">' +
        "<div>" +
          '<div class="footer-brand"><img src="assets/img/logo-badge.png" alt="Sarveshwar Shivalay Brooklyn" width="110" height="110"><strong>' + esc(pick(S.name)) + "</strong></div>" +
          '<p class="small">' + esc(tr("footer.about")) + "</p>" +
          (socials ? '<div class="socials">' + socials + "</div>" : "") +
        "</div>" +
        "<div><h4>" + esc(tr("footer.links")) + "</h4><ul>" + quick + "</ul></div>" +
        "<div><h4>" + esc(tr("footer.timings")) + "</h4><ul>" + sessions +
          "<li>" + esc(tr("footer.sundarkand")) + "</li></ul></div>" +
        "<div><h4>" + esc(tr("footer.visit")) + "</h4><ul>" +
          "<li>📍 " + esc(pick(S.address)) + "</li>" +
          '<li>✉️ <a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a></li>" + phone +
          '<li><a href="' + mapsDir() + '" target="_blank" rel="noopener">🧭 ' + esc(tr("cta.directions")) + " →</a></li>" +
        "</ul></div>" +
      "</div>" +
      '<div class="container footer-bottom">' +
        "<span>© " + new Date().getFullYear() + " " + esc(pick(S.trust)) + ". " + esc(tr("footer.rights")) + "</span>" +
        '<span class="visit-count" id="visit-count" hidden></span>' +
        '<span class="deva">॥ ॐ नमः शिवाय ॥</span>' +
      "</div>";
  }

  /* ---------------- Visitor counter (GoatCounter) ---------------- */
  var gcCode = String(S.goatcounter || "").replace(/[^a-z0-9-]/gi, "");
  var visitTotal = null;
  function startCounter() {
    if (!gcCode) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + gcCode + ".goatcounter.com/count");
    document.head.appendChild(s);
    if (!window.fetch) return;
    fetch("https://" + gcCode + ".goatcounter.com/counter/TOTAL.json?start=2026-11-01&t=" + Math.floor(Date.now() / 600000))   // start date: without it GoatCounter returns 0; t: new URL every 10 min so the count is never stale
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && d.count) { visitTotal = String(d.count); paintVisits(); } })
      .catch(function () {});
  }
  function paintVisits() {
    var el = document.getElementById("visit-count");
    if (!el || visitTotal === null) return;
    el.textContent = "👁 " + tr("footer.visitors") + ": " + visitTotal;
    el.hidden = false;
  }

  function buildActionBar() {
    var call = telHref() || "contact.html#contact";
    var wa = waHref(tr("wa.greeting")) || "contact.html#contact";
    return '' +
      '<a href="' + call + '"><span>📞</span><span>' + esc(tr("bar.call")) + "</span></a>" +
      '<a href="' + wa + '"' + (wa.indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "") + "><span>💬</span><span>WhatsApp</span></a>" +
      '<a class="is-primary" href="contact.html#donate"><span>🪔</span><span>' + esc(tr("bar.donate")) + "</span></a>" +
      '<a href="' + mapsDir() + '" target="_blank" rel="noopener"><span>🧭</span><span>' + esc(tr("bar.map")) + "</span></a>";
  }

  var els = {};
  function mountLayout() {
    var skip = document.createElement("a");
    skip.className = "skip-link"; skip.href = "#main"; skip.id = "skip-link";
    var mantra = document.createElement("div");
    mantra.className = "mantra-bar"; mantra.setAttribute("lang", "sa");
    mantra.textContent = "॥ ॐ नमः शिवाय ॥ श्री गणेशाय नमः ॥ जय श्री राम ॥";
    els.ticker = document.createElement("div");
    els.ticker.className = "ticker"; els.ticker.setAttribute("role", "region");
    els.header = document.createElement("header");
    els.header.className = "site-header";
    var first = document.body.firstChild;
    [skip, mantra, els.ticker, els.header].forEach(function (n) { document.body.insertBefore(n, first); });

    els.footer = document.createElement("footer");
    els.footer.className = "site-footer";
    els.bar = document.createElement("nav");
    els.bar.className = "action-bar"; els.bar.setAttribute("aria-label", "Quick actions");
    els.toast = document.createElement("div");
    els.toast.className = "toast"; els.toast.setAttribute("role", "status"); els.toast.setAttribute("aria-live", "polite");
    document.body.appendChild(els.footer);
    document.body.appendChild(els.bar);
    document.body.appendChild(els.toast);
  }

  function renderLayout() {
    document.getElementById("skip-link").textContent = tr("skip");
    els.ticker.setAttribute("aria-label", tr("ticker.label"));
    els.ticker.innerHTML = buildTicker();
    els.header.innerHTML = buildHeader();
    els.footer.innerHTML = buildFooter();
    els.bar.innerHTML = buildActionBar();
    bindHeader();
  }

  function bindHeader() {
    els.header.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
    var toggle = els.header.querySelector(".nav-toggle");
    var navEl = els.header.querySelector(".main-nav");
    toggle.addEventListener("click", function () {
      var open = !document.body.classList.contains("nav-open");
      navEl.style.top = els.header.getBoundingClientRect().bottom + "px";
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    navEl.addEventListener("click", function (e) {
      if (e.target.closest("a")) { document.body.classList.remove("nav-open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
      document.body.classList.remove("nav-open");
      var t = document.querySelector(".nav-toggle"); if (t) { t.setAttribute("aria-expanded", "false"); t.focus(); }
    }
  });
  window.addEventListener("scroll", function () {
    if (els.header) els.header.classList.toggle("is-scrolled", window.scrollY > 40);
  }, { passive: true });

  /* ---------------- Static text translation ---------------- */
  function translateStatic() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (!el.hasAttribute("data-en")) el.setAttribute("data-en", el.innerHTML);
      var k = el.getAttribute("data-i18n");
      var v = lang === "en" ? null : (DICT[lang] && DICT[lang][k]);
      el.innerHTML = v || el.getAttribute("data-en");
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      if (!el.hasAttribute("data-en-ph")) el.setAttribute("data-en-ph", el.getAttribute("placeholder") || "");
      var v = lang === "en" ? null : (DICT[lang] && DICT[lang][el.getAttribute("data-i18n-ph")]);
      el.setAttribute("placeholder", v || el.getAttribute("data-en-ph"));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      if (!el.hasAttribute("data-en-alt")) el.setAttribute("data-en-alt", el.getAttribute("alt") || "");
      var v = lang === "en" ? null : (DICT[lang] && DICT[lang][el.getAttribute("data-i18n-alt")]);
      el.setAttribute("alt", v || el.getAttribute("data-en-alt"));
    });
    var titleKey = document.body.getAttribute("data-title-key");
    if (titleKey) {
      if (!document.documentElement.hasAttribute("data-en-title")) document.documentElement.setAttribute("data-en-title", document.title);
      var t = lang === "en" ? null : DICT[lang] && DICT[lang][titleKey];
      document.title = t ? t + " | " + pick(S.name) : document.documentElement.getAttribute("data-en-title");
    }
  }

  /* ---------------- Dynamic renderers ---------------- */
  var renderers = [];
  function on(id, fn) { var el = document.getElementById(id); if (el) renderers.push(function () { fn(el); }); }

  // Today's date (Aaj Ka Shringar)
  on("today-date", function (el) { el.textContent = fmtDate(new Date()); });

  // Open / closed status pill(s)
  function statusInfo() {
    var n = istParts(), mins = n.h * 60 + n.min;
    var ss = (S.sessions || []).slice().sort(function (a, b) { return toMin(a.open) - toMin(b.open); });
    for (var i = 0; i < ss.length; i++) {
      if (mins >= toMin(ss[i].open) && mins < toMin(ss[i].close)) return { open: true, text: fmt(tr("status.open"), { time: fmtTime(ss[i].close) }) };
    }
    for (var j = 0; j < ss.length; j++) {
      if (mins < toMin(ss[j].open)) return { open: false, text: fmt(tr("status.closedToday"), { time: fmtTime(ss[j].open) }) };
    }
    return { open: false, text: fmt(tr("status.closedTomorrow"), { time: ss[0] ? fmtTime(ss[0].open) : "" }) };
  }
  function paintStatus() {
    document.querySelectorAll("[data-status]").forEach(function (el) {
      var s = statusInfo();
      el.classList.toggle("is-open", s.open); el.classList.toggle("is-closed", !s.open);
      el.innerHTML = '<span class="status-dot" aria-hidden="true"></span><span>' + esc(s.text) + "</span>";
    });
  }
  renderers.push(paintStatus);

  // Next aarti pill
  function nextAartiLabel() {
    var n = istParts(), mins = n.h * 60 + n.min;
    var ss = (S.sessions || []).slice().sort(function (a, b) { return toMin(a.aarti) - toMin(b.aarti); });
    var next = ss.filter(function (s) { return toMin(s.aarti) > mins; })[0];
    return next ? fmt(tr("aarti.nextToday"), { name: pick(next.aartiName), time: fmtTime(next.aarti) })
                : (ss[0] ? fmt(tr("aarti.nextTomorrow"), { name: pick(ss[0].aartiName), time: fmtTime(ss[0].aarti) }) : "");
  }
  on("next-aarti", function (el) {
    el.innerHTML = '<span aria-hidden="true">🔔</span><span>' + esc(nextAartiLabel()) + "</span>";
  });

  // Session summary tiles (home info strip)
  on("info-darshan", function (el) {
    el.innerHTML = darshanGroups().map(function (g) {
      return "<strong>" + esc(g.label) + ":</strong> " + g.times;
    }).join("<br>");
  });
  on("info-aarti", function (el) {
    el.innerHTML = (S.sessions || []).map(function (s) {
      return "<strong>" + esc(pick(s.aartiName)) + ":</strong> " + fmtTime(s.aarti);
    }).join("<br>");
  });
  on("info-sundarkand", function (el) {
    var sk = nextSundarkand();
    el.innerHTML = sk ? "<strong>" + esc(fmtDate(istDate(sk.date, sk.time), { weekday: "short", day: "numeric", month: "long" })) + "</strong><br>" + fmtTime(sk.time) + " " + esc(tr("onwards")) : "";
  });

  // Countdown
  var cdTimer = null;
  on("countdown", function (el) {
    var mode = el.getAttribute("data-mode") || "any";
    var ev = mode === "sundarkand" ? nextSundarkand()
      : mode.indexOf("date:") === 0 ? (S.festivals || []).filter(function (f) { return f.date === mode.slice(5); })[0]
      : upcomingEvents(true)[0];
    if (!ev) { el.closest(".countdown-card") && (el.closest(".countdown-card").hidden = true); return; }
    var target = istDate(ev.date, ev.time || "06:00");
    var card = el.closest(".countdown-card") || document;
    var nm = card.querySelector("[data-cd-name]"); if (nm) nm.innerHTML = (ev.icon ? ev.icon + " " : "") + esc(pick(ev.name));
    var dt = card.querySelector("[data-cd-date]"); if (dt) dt.textContent = fmtDate(target, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + " · " + fmtTime(ev.time || "06:00");
    var cal = card.querySelector("[data-cd-cal]"); if (cal) cal.href = gcalLink(ev);
    var units = ["days", "hours", "mins", "secs"];
    el.innerHTML = units.map(function (u) {
      return '<div class="countdown__unit"><span class="countdown__num" data-u="' + u + '">00</span><span class="countdown__label">' + esc(tr("cd." + u)) + "</span></div>";
    }).join("");
    function tick() {
      var diff = Math.max(0, target - new Date());
      var v = { days: Math.floor(diff / 864e5), hours: Math.floor(diff / 36e5) % 24, mins: Math.floor(diff / 6e4) % 60, secs: Math.floor(diff / 1e3) % 60 };
      units.forEach(function (u) { var n = el.querySelector('[data-u="' + u + '"]'); if (n) n.textContent = pad(v[u]); });
      if (diff === 0) { var live = card.querySelector("[data-cd-live]"); if (live) live.hidden = false; }
    }
    tick();
    clearInterval(cdTimer); cdTimer = setInterval(tick, 1000);
  });

  // Upcoming events list
  function eventHTML(ev) {
    var d = istDate(ev.date, ev.time || "06:00");
    var day = fmtDate(d, { day: "numeric" }), mon = fmtDate(d, { month: "short" });
    var when = fmtDate(d, { weekday: "long" }) + (ev.time ? " · " + fmtTime(ev.time) : "");
    return '<article class="event reveal">' +
      '<div class="event__date" aria-hidden="true"><span class="event__day">' + day + '</span><span class="event__mon">' + esc(mon) + "</span></div>" +
      "<div><h4>" + (ev.icon ? ev.icon + " " : "") + (ev.page ? '<a href="' + esc(ev.page) + '">' + esc(pick(ev.name)) + " →</a>" : esc(pick(ev.name))) +
        (ev.recurring ? '<span class="badge">' + esc(tr("badge.monthly")) + "</span>" : "") +
        (ev.featured ? '<span class="badge badge--saffron">' + esc(tr("badge.major")) + "</span>" : "") + "</h4>" +
        '<p><span class="sr-only">' + esc(fmtDate(d)) + " — </span>" + esc(when) + (pick(ev.desc) ? " — " + esc(pick(ev.desc)) : "") + "</p></div>" +
      '<div class="event__actions"><a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="' + gcalLink(ev) + '">📅 ' + esc(tr("cta.addCal")) + "</a></div>" +
    "</article>";
  }
  on("events", function (el) {
    var limit = +(el.getAttribute("data-limit") || 0);
    var list = upcomingEvents(el.getAttribute("data-sundarkand") !== "false");
    if (limit) list = list.slice(0, limit);
    el.innerHTML = list.length ? list.map(eventHTML).join("") : '<p class="muted center">' + esc(tr("events.none")) + "</p>";
    observeReveal(el);
  });

  // Full festival table (timings page)
  on("festival-table", function (el) {
    var now = new Date(), nextMarked = false;
    var rows = (S.festivals || []).slice().sort(function (a, b) { return istDate(a.date, a.time) - istDate(b.date, b.time); }).map(function (f) {
      var d = istDate(f.date, f.time || "06:00");
      var past = istDate(f.date, "23:59") < now;
      var cls = past ? "is-past" : (!nextMarked ? (nextMarked = true, "is-next") : "");
      return '<tr class="' + cls + '"><td><strong>' + (f.icon || "") + " " + (f.page ? '<a href="' + esc(f.page) + '">' + esc(pick(f.name)) + " →</a>" : esc(pick(f.name))) + "</strong>" + (cls === "is-next" ? ' <span class="badge badge--saffron">' + esc(tr("badge.next")) + "</span>" : "") + "</td>" +
        "<td>" + esc(fmtDate(d, { weekday: "short", day: "numeric", month: "short", year: "numeric" })) + "</td>" +
        "<td>" + esc(pick(f.desc)) + "</td>" +
        "<td>" + (past ? "" : '<a class="copy-btn" target="_blank" rel="noopener" href="' + gcalLink(f) + '">📅 ' + esc(tr("cta.add")) + "</a>") + "</td></tr>";
    }).join("");
    el.innerHTML = "<thead><tr><th>" + esc(tr("th.festival")) + "</th><th>" + esc(tr("th.date")) + "</th><th>" + esc(tr("th.highlights")) + "</th><th><span class='sr-only'>" + esc(tr("cta.addCal")) + "</span></th></tr></thead><tbody>" + rows + "</tbody>";
  });

  // Sessions (timings page)
  on("sessions", function (el) {
    el.innerHTML = (S.sessions || []).map(function (s) {
      return '<div class="session reveal" data-icon="' + s.icon + '"><h3>' + esc(pick(s.name)) + "</h3><dl>" +
        "<dt>" + esc(tr(s.publicOpen ? "ses.residents" : "ses.darshan")) + "</dt><dd>" + fmtTime(s.open) + " – " + fmtTime(s.close) + "</dd>" +
        (s.publicOpen ? "<dt>" + esc(tr("ses.public")) + "</dt><dd>" + fmtTime(s.publicOpen) + " – " + fmtTime(s.publicClose) + "</dd>" : "") +
        "<dt>" + esc(pick(s.aartiName)) + "</dt><dd>" + fmtTime(s.aarti) + "</dd></dl></div>";
    }).join("");
    observeReveal(el);
  });

  // Weekly observances
  on("week", function (el) {
    var today = istParts().dow;
    var names = tr("week.days").split(",");
    el.innerHTML = (S.week || []).map(function (w, i) {
      return '<div class="week-day' + (i === today ? " is-today" : "") + '"' + (i === today ? ' aria-current="date"' : "") + '>' +
        '<div class="week-day__name">' + esc(names[i] || "") + (i === today ? " · " + esc(tr("today")) : "") + "</div>" +
        '<div class="week-day__deity" aria-hidden="true">' + w.icon + "</div>" +
        '<div class="week-day__text">' + esc(pick(w.text)) + "</div></div>";
    }).join("");
  });

  // Sundarkand program & date
  on("sk-program", function (el) {
    el.innerHTML = ((S.sundarkand || {}).program || []).map(function (p) {
      return "<li><time>" + fmtTime(p.time) + "</time><span>" + esc(pick(p.text)) + "</span></li>";
    }).join("");
  });
  on("sk-date", function (el) {
    var sk = nextSundarkand();
    if (sk) el.textContent = fmtDate(istDate(sk.date, sk.time));
    var cal = document.getElementById("sk-cal"); if (cal && sk) cal.href = gcalLink(sk);
  });

  // Gallery
  var galleryFilter = "all";
  on("gallery", function (el) {
    var items = S.gallery || [];
    el.innerHTML = items.map(function (g, i) {
      return '<button type="button" class="masonry__item reveal" data-cat="' + esc(g.cat) + '" data-index="' + i + '"' + (galleryFilter !== "all" && g.cat !== galleryFilter ? " hidden" : "") + ">" +
        '<img src="' + esc(g.src) + '" alt="' + esc(pick(g.caption)) + '" loading="lazy">' +
        '<span class="masonry__cap">' + esc(pick(g.caption)) + "</span></button>";
    }).join("");
    observeReveal(el);
    el.onclick = function (e) {
      var b = e.target.closest(".masonry__item"); if (!b) return;
      var visible = [].slice.call(el.querySelectorAll(".masonry__item:not([hidden])")).map(function (x) { return +x.getAttribute("data-index"); });
      openLightbox(visible, +b.getAttribute("data-index"));
    };
  });
  on("gallery-chips", function (el) {
    var cats = ["all", "temple", "shringar", "festival", "community"];
    el.innerHTML = cats.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + c + '" aria-pressed="' + (c === galleryFilter) + '">' + esc(tr("cat." + c)) + "</button>";
    }).join("");
    el.onclick = function (e) {
      var c = e.target.closest(".chip"); if (!c) return;
      galleryFilter = c.getAttribute("data-cat");
      el.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); });
      document.querySelectorAll("#gallery .masonry__item").forEach(function (it) {
        it.hidden = galleryFilter !== "all" && it.getAttribute("data-cat") !== galleryFilter;
      });
    };
  });

  // Lightbox
  var lb, lbList = [], lbPos = 0, lbReturn = null;
  function ensureLightbox() {
    if (lb) return lb;
    lb = document.createElement("div");
    lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
    lb.innerHTML = '<button class="lightbox__btn lightbox__close" type="button" data-lb="close">✕</button>' +
      '<button class="lightbox__btn lightbox__prev" type="button" data-lb="prev">‹</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lightbox__btn lightbox__next" type="button" data-lb="next">›</button>';
    document.body.appendChild(lb);
    lb.addEventListener("click", function (e) {
      var a = e.target.getAttribute("data-lb");
      if (a === "close" || e.target === lb) closeLightbox();
      else if (a === "prev") stepLightbox(-1);
      else if (a === "next") stepLightbox(1);
    });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (sx == null) return; var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1); sx = null;
    });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    });
    return lb;
  }
  function paintLightbox() {
    var g = S.gallery[lbList[lbPos]];
    lb.querySelector("img").src = g.src;
    lb.querySelector("img").alt = pick(g.caption);
    lb.querySelector("figcaption").textContent = pick(g.caption) + "  ·  " + (lbPos + 1) + " / " + lbList.length;
    lb.querySelector("[data-lb=close]").setAttribute("aria-label", tr("lb.close"));
    lb.querySelector("[data-lb=prev]").setAttribute("aria-label", tr("lb.prev"));
    lb.querySelector("[data-lb=next]").setAttribute("aria-label", tr("lb.next"));
  }
  function openLightbox(list, index) {
    ensureLightbox(); lbList = list; lbPos = Math.max(0, list.indexOf(index)); lbReturn = document.activeElement;
    paintLightbox(); lb.classList.add("is-open"); document.body.style.overflow = "hidden";
    lb.querySelector("[data-lb=close]").focus();
  }
  function stepLightbox(d) { lbPos = (lbPos + d + lbList.length) % lbList.length; paintLightbox(); }
  function closeLightbox() { lb.classList.remove("is-open"); document.body.style.overflow = ""; if (lbReturn) lbReturn.focus(); }

  // Drive albums
  on("albums", function (el) {
    var list = (S.albums || []).filter(function (a) { return a.url; });
    el.innerHTML = list.map(function (a) {
      return '<a class="album" href="' + esc(a.url) + '" target="_blank" rel="noopener"><span class="album__icon" aria-hidden="true">' + a.icon + "</span>" +
        "<span><strong>" + esc(pick(a.name)) + "</strong><span>" + esc(pick(a.desc)) + " · Google Drive ↗</span></span></a>";
    }).join("");
    var wrap = el.closest("[data-albums-wrap]"); if (wrap) wrap.hidden = !list.length;
  });
  /* ---- Google Sheet back office (bookings / temple needs) ---- */
  function bookingUrl() { return ((S.booking || {}).scriptUrl || "").trim(); }
  function api(params) {
    var u = bookingUrl(); if (!u) return Promise.reject(new Error("offline"));
    var q = Object.keys(params).map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(params[k]); }).join("&");
    return fetch(u + (u.indexOf("?") < 0 ? "?" : "&") + q, { redirect: "follow" }).then(function (r) { return r.json(); });
  }
  function apiPost(data) {
    var u = bookingUrl(); if (!u) return Promise.reject(new Error("offline"));
    // text/plain avoids a CORS pre-flight, which Apps Script does not answer
    return fetch(u, { method: "POST", body: JSON.stringify(data), headers: { "Content-Type": "text/plain;charset=utf-8" }, redirect: "follow" })
      .then(function (r) { return r.json(); });
  }
  // "Today's Shringar offered by …" (only when the family agreed to show their name)
  var creditsCache = null;
  on("shringar-credit", function (el) {
    function paint(c) {
      var name = c && c.credits && c.credits.shringar;
      el.hidden = !name;
      if (name) el.innerHTML = "🙏 " + esc(fmt(tr("credit.shringar"), { name: name }));
    }
    if (creditsCache) return paint(creditsCache);
    if (!bookingUrl()) { el.hidden = true; return; }
    api({ action: "credits" }).then(function (c) { creditsCache = c; paint(c); }).catch(function () { el.hidden = true; });
  });

  // Temple needs (Donate page): "Ask Samiti" or "✓ Sponsored" from the Google Sheet
  var needsCache = null;
  on("needs-list", function (el) {
    var cats = ["safety", "comfort", "sound", "puja", "upkeep", "media"];
    function paint(st) {
      var items = (st && st.items) || {};
      el.innerHTML = cats.map(function (c) {
        var list = (S.needs || []).filter(function (n) { return n.cat === c; });
        if (!list.length) return "";
        return '<div class="needs-cat reveal"><h3 class="needs-cat__title">' + esc(tr("ncat." + c)) + '</h3><div class="needs-grid">' +
          list.map(function (n) {
            var it = items[n.code] || {}, done = String(it.status || "").toLowerCase() === "sponsored", nm = pick(n.name);
            return '<div class="need' + (done ? " is-done" : "") + '"><span class="need__icon" aria-hidden="true">' + n.icon + "</span>" +
              '<div class="need__body"><strong>' + esc(nm) + "</strong>" +
              (done ? '<span class="need__done">✓ ' + esc(tr("needs.done")) + (it.by ? " — " + esc(it.by) : "") + "</span>"
                    : '<a class="btn btn--sm btn--ghost" target="_blank" rel="noopener" href="' + esc(waHref(fmt(tr("needs.waMsg"), { item: nm })) || "contact.html#contact") + '">💬 ' + esc(tr("needs.ask")) + "</a>") +
              "</div></div>";
          }).join("") + "</div></div>";
      }).join("");
      observeReveal(el);
    }
    paint(needsCache);
    if (!needsCache && bookingUrl()) api({ action: "needs" }).then(function (d) { if (d && d.ok) { needsCache = d; paint(d); } }).catch(function () {});
  });

  on("shringar-archive", function (el) {
    var a = (S.albums || [])[0];
    if (a && a.url) el.href = a.url; else el.hidden = true;
  });

  // Videos
  function ytTile(v, big) {
    if (!v.id) {
      return '<div class="yt yt--empty"><div><div style="font-size:' + (big ? "3rem" : "2.2rem") + '" aria-hidden="true">▶️</div><strong>' + esc(pick(v.title)) + "</strong><br><span>" + esc(tr("video.soon")) + "</span></div></div>";
    }
    return '<button type="button" class="yt" data-yt="' + esc(v.id) + '" aria-label="' + esc(tr("video.play") + ": " + pick(v.title)) + '">' +
      '<img src="https://i.ytimg.com/vi/' + esc(v.id) + "/" + (big ? "maxresdefault" : "hqdefault") + '.jpg" alt="" loading="lazy" onerror="this.src=\'https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg\'">' +
      '<span class="yt__play" aria-hidden="true"></span></button>';
  }
  function bindYT(root) {
    root.querySelectorAll("[data-yt]").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + b.getAttribute("data-yt") + "?autoplay=1&rel=0";
        f.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
        f.allowFullscreen = true; f.title = b.getAttribute("aria-label");
        var wrap = document.createElement("div");
        wrap.className = b.className; wrap.appendChild(f);
        b.replaceWith(wrap);
      });
    });
  }
  on("video-feature", function (el) {
    var v = (S.videos || [])[0]; if (!v) { el.hidden = true; return; }
    el.innerHTML = ytTile(v, true) + '<div class="video-card__body"><h3>' + esc(pick(v.title)) + "</h3><p>" + esc(pick(v.desc)) + "</p></div>";
    bindYT(el);
  });
  on("video-grid", function (el) {
    var start = +(el.getAttribute("data-start") || 1), limit = +(el.getAttribute("data-limit") || 99);
    el.innerHTML = (S.videos || []).slice(start, start + limit).map(function (v) {
      return '<article class="video-card reveal">' + ytTile(v, false) + '<div class="video-card__body"><h3>' + esc(pick(v.title)) + "</h3><p>" + esc(pick(v.desc)) + "</p></div></article>";
    }).join("");
    el.querySelectorAll(".video-card").forEach(bindYT);
    observeReveal(el);
  });
  // YouTube Shorts (videos page): newest public Shorts from the Apps Script (action=shorts)
  var shortsList = null;
  on("shorts-list", function (el) {
    if (shortsList === null) {
      shortsList = [];
      api({ action: "shorts" }).then(function (r) {
        shortsList = (r && r.shorts || []).filter(function (x) { return /^[\w-]{11}$/.test(x.id); });
        paintShorts(el);
      }).catch(function () {});
    }
    paintShorts(el);
  });
  function paintShorts(el) {
    var wrap = document.getElementById("shorts");
    if (wrap) wrap.hidden = !shortsList.length;
    el.innerHTML = shortsList.map(function (v) {
      return '<article class="short-card"><button type="button" class="yt yt--short" data-yt="' + v.id + '" aria-label="' + esc(tr("video.play") + ": " + v.title) + '">' +
        '<img src="https://i.ytimg.com/vi/' + v.id + '/oardefault.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg\'">' +
        '<span class="yt__play" aria-hidden="true"></span></button><h3>' + esc(v.title) + "</h3></article>";
    }).join("");
    bindYT(el);
  }
  // Live Darshan: the Apps Script (action=live) says whether the YouTube channel is live right now.
  // Live → the stream plays in #live-darshan; not live → a "next aarti" card. Re-checked every minute.
  var liveId = "", liveStarted = false, bigObs = null, bigInView = false;
  function liveWatchUrl() { return liveId ? "https://www.youtube.com/watch?v=" + liveId : S.liveUrl; }
  function checkLive() {
    if (document.visibilityState === "hidden") return;
    api({ action: "live" }).then(function (r) {
      var id = r && r.live && /^[\w-]{11}$/.test(r.videoId) ? r.videoId : "";
      if (id !== liveId) { liveId = id; renderLive(); }
    }).catch(function () {});
  }
  function renderLive() {
    var el = document.getElementById("live-darshan");
    if (el) {
      var yt = (S.social && S.social.youtube) || "";
      var frame = el.querySelector("iframe");
      if (liveId && !(frame && frame.getAttribute("data-id") === liveId)) {
        el.innerHTML = '<div class="live-box__head"><span class="live-dot" aria-hidden="true"></span><strong data-live-t></strong></div>' +
          '<div class="yt"><iframe data-id="' + liveId + '" src="https://www.youtube-nocookie.com/embed/' + liveId +
          '?autoplay=1&mute=1&playsinline=1&rel=0" title="Live Darshan" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>' +
          '<div class="btn-row mt-2"><a class="btn btn--ghost" target="_blank" rel="noopener" href="' + liveWatchUrl() + '" data-live-open></a></div>';
      } else if (!liveId) {
        el.innerHTML = '<div class="live-box__off"><span class="live-box__icon" aria-hidden="true">📺</span><div>' +
          '<h3 data-live-t></h3><p class="muted" data-live-p></p><p class="date-chip" data-live-next></p>' +
          (yt ? '<div class="btn-row mt-2"><a class="btn" target="_blank" rel="noopener" href="' + esc(yt) + '?sub_confirmation=1" data-live-sub></a>' +
                '<a class="btn btn--ghost" target="_blank" rel="noopener" href="' + esc(yt) + '/streams" data-live-past></a></div>' : "") +
          "</div></div>";
      }
      el.classList.toggle("is-live", !!liveId);
      var set = function (sel, key) { var x = el.querySelector(sel); if (x) x.textContent = tr(key); };
      set("[data-live-t]", liveId ? "live.nowT" : "live.offT");
      set("[data-live-p]", "live.offP"); set("[data-live-sub]", "live.sub");
      set("[data-live-past]", "live.past"); set("[data-live-open]", "live.open");
      var nx = el.querySelector("[data-live-next]"); if (nx) nx.textContent = "🔔 " + nextAartiLabel();
    }
    var b = document.getElementById("live-banner");
    if (b) { var u = liveWatchUrl(); b.hidden = !u || !!el; var a = b.querySelector("a"); if (a && u) a.href = u; }
    // Mini-player: every page without the big box, plus Home (hidden while the big box is on screen)
    if (el && document.body.getAttribute("data-page") === "home" && !bigObs && "IntersectionObserver" in window) {
      bigObs = new IntersectionObserver(function (es) {
        bigInView = es[0].isIntersecting; var m = document.getElementById("live-mini"); if (m) m.hidden = bigInView;
      });
      bigObs.observe(el);
    }
    if (!el || bigObs) renderMiniLive();
    if (!liveStarted && bookingUrl()) { liveStarted = true; checkLive(); setInterval(checkLive, 60000); document.addEventListener("visibilitychange", checkLive); }
  }
  // Floating mini-player on pages without the big live box. ✕ hides it for this stream only.
  function renderMiniLive() {
    var box = document.getElementById("live-mini"), shut = "";
    try { shut = localStorage.getItem("bss-live-closed") || ""; } catch (e) {}
    if (!liveId || shut === liveId) { if (box) box.remove(); return; }
    if (!box || box.getAttribute("data-id") !== liveId) {
      if (box) box.remove();
      box = document.createElement("aside");
      box.id = "live-mini"; box.className = "live-mini"; box.setAttribute("data-id", liveId);
      box.innerHTML = '<div class="live-mini__bar"><span class="live-dot" aria-hidden="true"></span><strong data-mini-t></strong>' +
        '<a class="live-mini__btn" target="_blank" rel="noopener" href="' + liveWatchUrl() + '" data-mini-open>⤢</a>' +
        '<button type="button" class="live-mini__btn" data-mini-close>✕</button></div>' +
        '<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/' + liveId +
        '?autoplay=1&mute=1&playsinline=1&rel=0" title="Live Darshan" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
      box.querySelector("[data-mini-close]").addEventListener("click", function () {
        try { localStorage.setItem("bss-live-closed", liveId); } catch (e) {}
        box.remove();
      });
      document.body.appendChild(box);
    }
    box.hidden = bigInView;
    box.setAttribute("aria-label", tr("live.nowT"));
    box.querySelector("[data-mini-t]").textContent = tr("live.mini");
    box.querySelector("[data-mini-open]").setAttribute("aria-label", tr("live.open"));
    box.querySelector("[data-mini-open]").title = tr("live.open");
    box.querySelector("[data-mini-close]").setAttribute("aria-label", tr("live.close"));
    box.querySelector("[data-mini-close]").title = tr("live.close");
  }
  renderers.push(renderLive);
  on("yt-channel", function (el) { if (S.social && S.social.youtube) el.href = S.social.youtube; else el.closest("[data-yt-wrap]").hidden = true; });

  // Donation details
  on("donate-upi", function (el) {
    var d = S.donation || {};
    if (d.upiId) {
      var q = "pa=" + encodeURIComponent(d.upiId) + "&pn=" + encodeURIComponent(d.upiName || pick(S.trust)) + "&cu=INR&tn=" + encodeURIComponent("Shivalay Daan");
      // Open Google Pay / PhonePe directly (Android: intent with the app's package; iPhone: the app's own scheme)
      var android = /Android/i.test(navigator.userAgent);
      var appLink = function (pkg, iosScheme) {
        return android ? "intent://pay?" + q + "#Intent;scheme=upi;package=" + pkg + ";end" : iosScheme + q;
      };
      el.innerHTML = '<p class="notice notice--info"><strong>⚠️ ' + esc(tr("donate.verify")) + "</strong></p>" +
        '<div class="kv__row"><span>UPI ID</span><strong>' + esc(d.upiId) + '</strong><button class="copy-btn" type="button" data-copy="' + esc(d.upiId) + '">' + esc(tr("cta.copy")) + "</button></div>" +
        '<div class="btn-row mt-2">' +
        '<a class="btn btn--gold" href="' + esc(appLink("com.google.android.apps.nbu.paisa.user", "gpay://upi/pay?")) + '">📱 Google Pay</a>' +
        '<a class="btn btn--gold" href="' + esc(appLink("com.phonepe.app", "phonepe://pay?")) + '">📱 PhonePe</a>' +
        "</div>" +
        '<p class="small muted mt-1">' + esc(tr("donate.upiHint")) + "</p>";
    } else {
      el.innerHTML = '<p class="notice notice--info">⏳ ' + esc(tr("donate.soon")) + "</p>";
    }
  });
  on("donate-80g", function (el) { el.hidden = !(S.donation && S.donation.has80G); });

  // Contact details
  // Samiti members
  function memberCard(m, big) {
    var avatar = m.photo
      ? '<img src="' + esc(m.photo) + '" alt="' + esc(pick(m.name) || tr("role." + m.role)) + '" loading="lazy">'
      : '<span class="member__om" aria-hidden="true">ॐ</span>';
    var name = pick(m.name);
    return '<article class="member' + (big ? " member--lead" : "") + ' reveal">' +
      '<div class="member__avatar">' + avatar + "</div>" +
      '<span class="member__role">' + esc(tr("role." + m.role)) + "</span>" +
      '<h3 class="member__name' + (name ? "" : " is-empty") + '">' + (name ? esc(name) : "&nbsp;") + "</h3>" +
    "</article>";
  }
  on("members-lead", function (el) {
    el.innerHTML = (S.members || []).filter(function (m) { return m.role !== "member"; }).map(function (m) { return memberCard(m, true); }).join("");
    observeReveal(el);
  });
  on("members-list", function (el) {
    el.innerHTML = (S.members || []).filter(function (m) { return m.role === "member"; }).map(function (m) { return memberCard(m, false); }).join("");
    observeReveal(el);
  });
  on("members-count", function (el) { el.textContent = String((S.members || []).length); });

  // Sahyogi Sadasya: names from the Seva Google Form's responses Sheet (via the Apps Script)
  var supporters = null, supLoading = false;
  on("supporters-list", function (el) {
    function paint() {
      var box = document.getElementById("supporters");
      if (!supporters || !supporters.length) { if (box) box.hidden = true; return; }
      el.innerHTML = supporters.map(function (n) {
        return '<article class="member reveal"><div class="member__avatar"><span class="member__om" aria-hidden="true">ॐ</span></div>' +
          '<h3 class="member__name">' + esc(n) + "</h3></article>";
      }).join("");
      if (box) box.hidden = false;
      observeReveal(el);
    }
    if (supporters) return paint();
    if (supLoading || !bookingUrl()) return;
    supLoading = true;
    api({ action: "supporters" }).then(function (d) {
      supporters = (d && d.ok && Array.isArray(d.names)) ? d.names.filter(function (n) { return typeof n === "string" && n; }) : [];
      var cur = document.getElementById("supporters-list"); if (cur) { el = cur; paint(); }
    }).catch(function () { supporters = []; });
  });

  on("contact-list", function (el) {
    var items = [
      ["📍", tr("contact.address"), esc(pick(S.address))],
      ["✉️", tr("contact.email"), '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>"]
    ];
    if (S.phone) items.push(["📞", tr("contact.phone"), '<a href="' + telHref() + '">' + prettyPhone(S.phone) + "</a>"]);
    if (S.whatsapp || S.phone) items.push(["💬", "WhatsApp", '<a target="_blank" rel="noopener" href="' + waHref(tr("wa.greeting")) + '">' + prettyPhone(S.whatsapp || S.phone) + "</a>"]);
    if (!S.phone) items.push(["📞", tr("contact.phone"), "<em class='muted'>" + esc(tr("comingSoon")) + "</em>"]);
    items.push(["🏛️", tr("contact.managed"), esc(pick(S.trust))]);
    el.innerHTML = items.map(function (i) {
      return '<li><span class="ci" aria-hidden="true">' + i[0] + "</span><span><strong>" + esc(i[1]) + "</strong>" + i[2] + "</span></li>";
    }).join("");
  });
  on("map", function (el) {
    if (!el.querySelector("iframe")) {
      el.innerHTML = '<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen src="' + mapsEmbed() + '"></iframe>';
    }
    el.querySelector("iframe").title = tr("contact.map");
  });
  document.querySelectorAll("[data-directions]").forEach(function (a) { a.href = mapsDir(); a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    var h = waHref(a.getAttribute("data-wa-text") || tr("wa.greeting"));
    if (h) { a.href = h; a.target = "_blank"; a.rel = "noopener"; } else { a.href = "contact.html#contact"; }
  });

  /* ---------------- Copy buttons + toast ---------------- */
  function toast(msg) {
    els.toast.textContent = msg; els.toast.classList.add("is-show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { els.toast.classList.remove("is-show"); }, 2200);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]"); if (!b) return;
    var v = b.getAttribute("data-copy");
    var done = function () { toast(tr("copied")); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(v).then(done, done);
    else { var t = document.createElement("textarea"); t.value = v; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (x) {} t.remove(); done(); }
  });

  /* ---------------- Reveal on scroll ---------------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function observeReveal(root) {
    (root || document).querySelectorAll(".reveal:not(.is-visible)").forEach(function (n) {
      if (io) io.observe(n); else n.classList.add("is-visible");
    });
  }

  /* ---------------- Language switch ---------------- */
  function renderAll() {
    document.documentElement.lang = lang;
    renderLayout();
    translateStatic();
    renderers.forEach(function (r) { try { r(); } catch (err) { if (window.console) console.error(err); } });
    paintVisits();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }
  function setLang(l) {
    if (!LOCALES[l] || l === lang) return;
    lang = l;
    try { localStorage.setItem("bss-lang", l); } catch (e) {}
    renderAll();
  }

  /* ---------------- Public helpers for page scripts ---------------- */
  window.BSS = {
    get lang() { return lang; }, tr: tr, pick: pick, esc: esc, fmt: fmt, toast: function (m) { toast(m); },
    fmtDate: fmtDate, fmtTime: fmtTime, observeReveal: observeReveal, waHref: waHref,
    istDate: istDate, gcalLink: gcalLink, api: api, apiPost: apiPost, bookingUrl: bookingUrl
  };

  /* ---------------- Boot ---------------- */
  if (io && !/[?&]noanim/.test(location.search)) document.documentElement.classList.add("js-reveal");
  mountLayout();
  renderAll();
  startCounter();
  observeReveal(document);
  setInterval(function () { paintStatus(); }, 60000);
})();
