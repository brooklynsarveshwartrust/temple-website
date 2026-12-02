/* Aarti page: tabs, read-along line highlight, text size, focus mode. */
(function () {
  "use strict";
  var B = window.BSS, list = window.AARTI || [];
  var tabsEl = document.getElementById("aarti-tabs");
  var box = document.getElementById("lyrics");
  if (!tabsEl || !box || !B) return;

  var size = 1.25;
  try { size = parseFloat(localStorage.getItem("bss-lyric-size")) || 1.25; } catch (e) {}
  var current = (location.hash || "").slice(1);
  if (!list.some(function (a) { return a.id === current; })) current = list[0] && list[0].id;

  function renderTabs() {
    tabsEl.innerHTML = list.map(function (a) {
      return '<button type="button" role="tab" class="aarti-tab" id="tab-' + a.id + '" aria-controls="lyrics" aria-selected="' + (a.id === current) + '" data-id="' + a.id + '" tabindex="' + (a.id === current ? 0 : -1) + '">' +
        '<span class="aarti-tab__icon" aria-hidden="true">' + a.icon + '</span><span><strong class="deva">' + B.esc(a.title) + "</strong><small>" + B.esc(B.pick(a.sub)) + "</small></span></button>";
    }).join("");
  }

  function renderLyrics() {
    var a = list.filter(function (x) { return x.id === current; })[0];
    if (!a) return;
    var body = a.sections.map(function (s) {
      var cls = s.type === "refrain" ? " refrain" : s.type === "doha" ? " doha" : "";
      return '<div class="stanza">' + (s.label ? '<span class="label">' + B.esc(B.pick(s.label)) + "</span>" : "") +
        s.lines.map(function (l) { return '<span class="line' + cls + '" tabindex="0">' + B.esc(l) + "</span>"; }).join("") + "</div>";
    }).join("");
    box.setAttribute("aria-labelledby", "tab-" + a.id);
    box.innerHTML =
      '<div class="lyrics__toolbar">' +
        "<div><div class=\"lyrics__title\" lang=\"sa\">" + a.icon + " " + B.esc(a.title) + '</div><div class="lyrics__meta">' + B.esc(B.pick(a.sub)) + "</div></div>" +
        '<div class="btn-row" style="gap:6px">' +
          '<button class="icon-btn" type="button" data-act="smaller" aria-label="' + B.esc(B.tr("ly.smaller")) + '">A−</button>' +
          '<button class="icon-btn" type="button" data-act="bigger" aria-label="' + B.esc(B.tr("ly.bigger")) + '">A+</button>' +
          '<button class="icon-btn" type="button" data-act="focus">' + B.esc(B.tr(box.classList.contains("is-focus") ? "ly.exit" : "ly.focus")) + "</button>" +
          '<button class="icon-btn" type="button" data-act="print" aria-label="' + B.esc(B.tr("ly.print")) + '">🖨️</button>' +
          '<button class="icon-btn" type="button" data-act="share" aria-label="' + B.esc(B.tr("ly.share")) + '">🔗</button>' +
        "</div></div>" +
      '<div class="lyrics__body" lang="sa" style="--lyric-size:' + size + 'rem">' + body + "</div>" +
      '<p class="small muted mt-3">' + B.esc(B.tr("ly.tip")) + "</p>";
  }

  function select(id, focusTab) {
    current = id;
    history.replaceState(null, "", "#" + id);
    renderTabs(); renderLyrics();
    if (focusTab) { var t = document.getElementById("tab-" + id); if (t) t.focus(); }
  }

  tabsEl.addEventListener("click", function (e) {
    var t = e.target.closest(".aarti-tab"); if (!t) return;
    select(t.getAttribute("data-id"));
    if (window.innerWidth < 960) box.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  tabsEl.addEventListener("keydown", function (e) {
    var i = list.findIndex(function (a) { return a.id === current; });
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); select(list[(i + 1) % list.length].id, true); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); select(list[(i - 1 + list.length) % list.length].id, true); }
  });

  function setActive(line) {
    box.querySelectorAll(".line.is-active").forEach(function (l) { l.classList.remove("is-active"); });
    if (line) { line.classList.add("is-active"); line.scrollIntoView({ behavior: "smooth", block: "center" }); }
  }
  box.addEventListener("click", function (e) {
    var line = e.target.closest(".line");
    if (line) { setActive(line); return; }
    var b = e.target.closest("[data-act]"); if (!b) return;
    var act = b.getAttribute("data-act");
    if (act === "bigger" || act === "smaller") {
      size = Math.min(2.4, Math.max(0.95, size + (act === "bigger" ? 0.15 : -0.15)));
      box.querySelector(".lyrics__body").style.setProperty("--lyric-size", size + "rem");
      try { localStorage.setItem("bss-lyric-size", String(size)); } catch (x) {}
    } else if (act === "focus") {
      box.classList.toggle("is-focus");
      document.body.style.overflow = box.classList.contains("is-focus") ? "hidden" : "";
      b.textContent = B.tr(box.classList.contains("is-focus") ? "ly.exit" : "ly.focus");
    } else if (act === "print") {
      window.print();
    } else if (act === "share") {
      var url = location.href;
      if (navigator.share) navigator.share({ title: document.title, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { B.toast(B.tr("copied")); });
    }
  });
  box.addEventListener("keydown", function (e) {
    var line = e.target.closest(".line");
    if (line && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setActive(line); }
    var lines = [].slice.call(box.querySelectorAll(".line"));
    var idx = lines.indexOf(box.querySelector(".line.is-active"));
    if (idx > -1 && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      var n = lines[idx + (e.key === "ArrowDown" ? 1 : -1)];
      if (n) { setActive(n); n.focus(); }
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && box.classList.contains("is-focus")) {
      box.classList.remove("is-focus"); document.body.style.overflow = ""; renderLyrics();
    }
  });
  window.addEventListener("hashchange", function () {
    var id = location.hash.slice(1);
    if (id !== current && list.some(function (a) { return a.id === id; })) select(id);
  });
  document.addEventListener("langchange", function () { renderTabs(); renderLyrics(); });

  renderTabs(); renderLyrics();
})();
