/* Sonu Jose Mathew · portfolio interactions. No dependencies. */
(function () {
  "use strict";
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var hasIO = "IntersectionObserver" in window;

  /* ---------- year + Dubai clock ---------- */
  $$("[data-year]").forEach(function (n) { n.textContent = new Date().getFullYear(); });
  var clock = $("[data-clock]");
  if (clock) {
    var tick = function () {
      try {
        clock.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dubai" }).format(new Date()) + " local time (GMT+4)";
      } catch (e) {}
    };
    tick(); setInterval(tick, 30000);
  }

  /* ---------- theme ---------- */
  var tbtn = $(".theme");
  function theme() { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function labelTheme() { if (tbtn) tbtn.setAttribute("aria-label", theme() === "dark" ? "Switch to light theme" : "Switch to dark theme"); }
  labelTheme();
  if (tbtn) tbtn.addEventListener("click", function () {
    var n = theme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", n);
    try { localStorage.setItem("sjm-theme", n); } catch (e) {}
    labelTheme();
  });

  /* ---------- nav: stuck state, mobile menu, active section ---------- */
  var nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
  var prog = $(".progress i");
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY;
      if (nav) nav.classList.toggle("is-stuck", y > 24);
      if (prog) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        prog.style.setProperty("--prog", max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      }
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    if (!links) return;
    links.classList.remove("is-open");
    nav.classList.remove("menu-open");
    document.body.classList.remove("menu-lock");
    burger.setAttribute("aria-expanded", "false");
  }
  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      nav.classList.toggle("menu-open", open);
      document.body.classList.toggle("menu-lock", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    var wide = window.matchMedia("(min-width: 900px)");
    if (wide.addEventListener) wide.addEventListener("change", closeMenu);
  }

  if (hasIO && document.body.classList.contains("page-home")) {
    var map = {};
    $$("[data-nav]").forEach(function (a) { map[a.getAttribute("data-nav")] = a; });
    var secs = [["work", $("#work")], ["work", $("#more")], ["about", $("#about")], ["contact", $("#contact")]];
    var seen = new Map();
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen.set(e.target, e.isIntersecting); });
      var on = null;
      secs.forEach(function (s) { if (s[1] && seen.get(s[1])) on = s[0]; });
      Object.keys(map).forEach(function (k) { map[k].classList.toggle("is-on", k === on); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(function (s) { if (s[1]) spy.observe(s[1]); });
  }

  /* ---------- reveal on scroll ---------- */
  // Long-form blocks get the same entrance without marking every node by hand.
  $$(".cv__sec > *, .cv__secBody > .cv__panel, .cv__secBody > .cv__stat, .cv__secBody > .cv__shots, .cv__secBody > .cv__fig, .cv__secBody > .cv__flow, .cv__secBody > .cv__finds, .cv__secBody > .cv__tableWrap, .cv__secBody > .cv__measure").forEach(function (n) {
    if (!n.closest("[data-r]") || n.matches(".cv__secBody > *")) n.setAttribute("data-r", "");
  });
  // A section body that is itself revealed would hide its children's own entrance.
  $$(".cv__secBody[data-r]").forEach(function (n) { if ($("[data-r]", n)) n.removeAttribute("data-r"); });
  var revealables = $$("[data-r], .cv__chart");
  if (!hasIO) revealables.forEach(function (n) { n.classList.add("in"); });
  else {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        ro.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    revealables.forEach(function (n) { ro.observe(n); });
    // Never leave content hidden if the observer misses (print, odd embeds).
    window.addEventListener("beforeprint", function () { revealables.forEach(function (n) { n.classList.add("in"); }); });
  }

  /* ---------- cursor glow on cards ---------- */
  if (window.matchMedia("(hover: hover)").matches) {
    $$("[data-glow]").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ---------- quick read ---------- */
  var stack = $(".stack");
  $$(".quickbtn").forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      panel.classList.toggle("is-open", open);
      // A pinned card cannot grow past the viewport, so the deck lies flat
      // while any quick read is open.
      if (stack) stack.classList.toggle("is-flat", !!$(".quick.is-open", stack));
    });
  });

  // Keyboard focus inside a pinned card could land on a control hidden under
  // the next card, so the deck also lies flat once focus arrives by keyboard.
  if (stack) stack.addEventListener("focusin", function (e) {
    try { if (e.target.matches(":focus-visible")) stack.classList.add("is-flat"); } catch (err) {}
  });

  /* ---------- galleries ---------- */
  $$(".cv__gal").forEach(function (gal) {
    var track = $(".cv__galTrack", gal), count = $(".cv__galCount", gal);
    var prev = $('[data-gal="prev"]', gal), next = $('[data-gal="next"]', gal);
    if (!track) return;
    var items = Array.prototype.slice.call(track.children);
    function per() { return Math.max(1, parseInt(getComputedStyle(track).getPropertyValue("--n"), 10) || 1); }
    function step() { var g = parseFloat(getComputedStyle(track).columnGap) || 0; return items[0].getBoundingClientRect().width + g; }
    function sync() {
      var n = per(), total = items.length;
      var first = Math.min(total - n, Math.round(track.scrollLeft / step())) + 1;
      if (first < 1) first = 1;
      var last = Math.min(total, first + n - 1);
      if (count) count.textContent = (first === last ? first : first + "-" + last) + " / " + total;
      if (prev) prev.disabled = track.scrollLeft < 4;
      if (next) next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 4;
    }
    function go(dir) { track.scrollBy({ left: dir * step() * per(), behavior: "smooth" }); }
    if (prev) prev.addEventListener("click", function () { go(-1); });
    if (next) next.addEventListener("click", function () { go(1); });
    track.addEventListener("scroll", function () { requestAnimationFrame(sync); }, { passive: true });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    });
    window.addEventListener("resize", sync);
    sync();
  });

  /* ---------- lightbox ---------- */
  var lb = $("#lb");
  if (lb && lb.showModal) {
    var lbImg = $("#lbImg"), lbCap = $("#lbCap");
    var open = function (src, cap, w) {
      lbImg.src = src; lbImg.alt = cap || "";
      lbCap.textContent = cap || "";
      lb.style.setProperty("--lbw", (w ? w : 1100) + "px");
      lb.showModal();
      lb.scrollTop = 0;
    };
    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-zoom]");
      if (t) { open(t.getAttribute("data-zoom"), t.getAttribute("data-cap"), t.getAttribute("data-w")); return; }
      var g = e.target.closest(".cv__galTrack > img");
      if (g) open(g.currentSrc || g.src, g.alt, 420);
    });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest(".lb__x")) lb.close(); });
    lb.addEventListener("close", function () { lbImg.removeAttribute("src"); });
  }
})();
