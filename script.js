/* ============================================================
   Siegfriedstraße 3 · St. Valentin — script.js (v5 „Daheim")
   Schlank & ruhig: Menü, Lightbox, sanfte Reveals, Nav-Status.
   ============================================================ */
(function () {
  "use strict";
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Lucide-Icons rendern ---------- */
  function icons() { if (window.lucide && typeof window.lucide.createIcons === "function") window.lucide.createIcons(); }

  /* ---------- Nav: Schatten + Floating-Button bei Scroll ---------- */
  var nav = document.getElementById("nav");
  var fab = document.getElementById("fab");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("is-scrolled", y > 12);
    if (fab) fab.classList.toggle("is-visible", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Sandwich-Menü ---------- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");
  var lastFocus = null;

  function focusables(el) {
    return Array.prototype.slice.call(
      el.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (n) { return n.offsetParent !== null; });
  }
  function openMenu() {
    if (!menu) return;
    lastFocus = document.activeElement;
    document.body.classList.add("menu-open");
    menu.setAttribute("aria-hidden", "false");
    if (burger) burger.setAttribute("aria-expanded", "true");
    var f = focusables(menu);
    if (f.length) f[0].focus();
  }
  function closeMenu() {
    if (!menu) return;
    document.body.classList.remove("menu-open");
    menu.setAttribute("aria-hidden", "true");
    if (burger) burger.setAttribute("aria-expanded", "false");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function toggleMenu() {
    if (document.body.classList.contains("menu-open")) closeMenu(); else openMenu();
  }
  if (burger) burger.addEventListener("click", toggleMenu);
  if (menu) {
    menu.removeAttribute("hidden");
    menu.setAttribute("aria-hidden", "true");
    // Menülinks schließen das Menü (und scrollen dann sanft zum Ziel)
    menu.querySelectorAll(".menu__link, .menu__aside a").forEach(function (a) {
      a.addEventListener("click", function () { closeMenu(); });
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var lbCur = document.getElementById("lb-cur");
  var lbTotal = document.getElementById("lb-total");
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-lb]"));
  var slides = items.map(function (fig) {
    var img = fig.querySelector("img");
    return { src: (img && img.getAttribute("src")) || "", cap: fig.getAttribute("data-cap") || (img ? img.alt : "") };
  });
  var idx = 0, lbFocus = null;

  if (lbTotal) lbTotal.textContent = String(slides.length);

  function showSlide(i) {
    if (!slides.length) return;
    idx = (i + slides.length) % slides.length;
    var s = slides[idx];
    if (lbImg) { lbImg.src = s.src; lbImg.alt = s.cap; }
    if (lbCap) lbCap.textContent = s.cap;
    if (lbCur) lbCur.textContent = String(idx + 1);
  }
  function openLb(i) {
    if (!lb) return;
    lbFocus = document.activeElement;
    showSlide(i);
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    var c = document.getElementById("lb-close");
    if (c) c.focus();
  }
  function closeLb() {
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    if (lbImg) lbImg.src = "";
    if (lbFocus && lbFocus.focus) lbFocus.focus();
  }
  items.forEach(function (fig, i) {
    fig.addEventListener("click", function () { openLb(i); });
    fig.setAttribute("role", "button");
    fig.setAttribute("tabindex", "0");
    fig.setAttribute("aria-label", "Foto vergrößern: " + (fig.getAttribute("data-cap") || ""));
    fig.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(i); }
    });
  });
  var lbClose = document.getElementById("lb-close");
  var lbPrev = document.getElementById("lb-prev");
  var lbNext = document.getElementById("lb-next");
  if (lbClose) lbClose.addEventListener("click", closeLb);
  if (lbPrev) lbPrev.addEventListener("click", function () { showSlide(idx - 1); });
  if (lbNext) lbNext.addEventListener("click", function () { showSlide(idx + 1); });
  if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });

  /* ---------- Tastatur (global) ---------- */
  document.addEventListener("keydown", function (e) {
    if (lb && lb.classList.contains("is-open")) {
      if (e.key === "Escape") closeLb();
      else if (e.key === "ArrowLeft") showSlide(idx - 1);
      else if (e.key === "ArrowRight") showSlide(idx + 1);
      else if (e.key === "Tab") {
        var f = focusables(lb);
        if (f.length) {
          var first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
      return;
    }
    if (document.body.classList.contains("menu-open")) {
      if (e.key === "Escape") closeMenu();
      else if (e.key === "Tab" && menu) {
        var mf = focusables(menu);
        if (mf.length) {
          var mfirst = mf[0], mlast = mf[mf.length - 1];
          if (e.shiftKey && document.activeElement === mfirst) { e.preventDefault(); mlast.focus(); }
          else if (!e.shiftKey && document.activeElement === mlast) { e.preventDefault(); mfirst.focus(); }
        }
      }
    }
  });

  /* ---------- Sanfte Reveals ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Print: alle <details> öffnen ---------- */
  var openForPrint = [];
  window.addEventListener("beforeprint", function () {
    openForPrint = [];
    document.querySelectorAll("details:not([open])").forEach(function (d) { openForPrint.push(d); d.open = true; });
  });
  window.addEventListener("afterprint", function () {
    openForPrint.forEach(function (d) { d.open = false; });
    openForPrint = [];
  });

  /* ---------- Start ---------- */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", icons);
  else icons();
  window.addEventListener("load", icons);
})();
