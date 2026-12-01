/* =====================================================================
   ProSync Edu — main.js
   Vanilla JS, no dependencies. Loaded with `defer` after courses-data.js.
   ---------------------------------------------------------------------
   01. Helpers (DOM, storage, formatting)
   02. Icons (inline SVG set)
   03. Tracking (Meta Pixel / GA4 — safe no-ops until you plug them in)
   04. Shared renderers (course card, thumbnail, avatar)
   05. Header: sticky shrink, mega menu, mobile nav, active links
   06. Announcement bar + evergreen countdown
   07. Scroll reveal + count-up
   08. Accordions
   09. Modals (video + exit-intent) & lead form
   10. Recent-enrollment toast
   11. Enroll click handling
   12. Page: Home
   13. Page: All Courses
   14. Page: Course sales page
   15. Boot
   ===================================================================== */
(function () {
  "use strict";

  const DATA = window.PROSYNC_DATA;
  if (!DATA) { console.error("[ProSync] courses-data.js not loaded"); return; }
  const SITE = DATA.site;
  const COURSES = DATA.courses;
  const FEAT = SITE.features || {};
  const PAGE = document.body.dataset.page || "home";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.documentElement.classList.remove("no-js");

  /* ===================================================================
     01. HELPERS
     =================================================================== */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
  const num = (n) => Number(n).toLocaleString("en-IN");
  const pctOff = (c) => Math.round((1 - c.price / c.originalPrice) * 100);
  const courseUrl = (c) => "course.html?c=" + encodeURIComponent(c.slug);
  const catLabel = (id) => (DATA.categories.find((x) => x.id === id) || {}).label || id;
  const findCourse = (slug) => COURSES.find((c) => c.slug === slug);
  const hash = (str) => { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h); };
  const todayKey = () => new Date().toDateString();

  /* localStorage / sessionStorage wrapped in try/catch (private mode, blocked storage, etc.) */
  const store = {
    get(k, session) { try { return (session ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } },
    set(k, v, session) { try { (session ? sessionStorage : localStorage).setItem(k, v); } catch (e) { /* ignore */ } }
  };

  const waLink = (msg) => "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(msg || SITE.whatsappMessage);

  /* ===================================================================
     02. ICONS — Lucide-style inline SVG (24×24, stroke)
     =================================================================== */
  const ICONS = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    bar: '<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    infinity: '<path class="inf-path" pathLength="100" d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    trending: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
    package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    bot: '<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    pointer: '<path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    phoneapp: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    "x-circle": '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    "check-circle": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    fire: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    tag: '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    youtube: '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    whatsapp: '<path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.4 4.8 5-1.3A9.8 9.8 0 1 0 12 2.2z"/><path fill="currentColor" stroke="none" d="M8.6 7.4c.25-.5.5-.5.8-.5h.55c.2 0 .4 0 .58.45l.75 1.8c.07.17.06.36-.03.52l-.45.65c-.1.15-.17.3-.02.56.58.98 1.35 1.74 2.4 2.33.27.15.42.1.57-.07l.66-.78c.17-.2.37-.2.58-.12l1.72.86c.25.12.4.2.4.38 0 .4-.1 1.05-.6 1.45-.57.48-1.35.76-2.2.57-1.35-.3-2.85-1.05-4.3-2.5S8.2 10.9 7.95 9.85c-.2-.95-.06-1.75.65-2.45z"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    play: '<path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z"/>'
  };
  const FILLED = new Set(["star", "play"]);

  function icon(name, cls = "") {
    const body = ICONS[name] || ICONS.sparkles;
    const fill = FILLED.has(name) ? " icon--fill" : "";
    const arrow = name === "arrow" ? " icon--arrow" : "";
    return `<svg class="icon${fill}${arrow} ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
  }
  /* Static HTML uses <span data-icon="name"></span> — hydrate them */
  function hydrateIcons(root = document) {
    $$("[data-icon]", root).forEach((el) => { if (!el.firstElementChild) el.innerHTML = icon(el.dataset.icon, el.dataset.iconClass || ""); });
  }
  const starsHTML = (n = 5) => `<span class="stars" aria-hidden="true">${icon("star").repeat(Math.round(n))}</span>`;

  /* ===================================================================
     03. TRACKING — fires to Meta Pixel / GA4 / GTM dataLayer if present
     =================================================================== */
  const GA4_MAP = { InitiateCheckout: "begin_checkout", Lead: "generate_lead", Contact: "contact", ViewContent: "view_item" };
  function track(event, params = {}) {
    try {
      if (typeof window.fbq === "function") window.fbq("track", event, params);
      if (typeof window.gtag === "function") {
        window.gtag("event", GA4_MAP[event] || event, {
          currency: params.currency, value: params.value,
          items: params.content_ids ? [{ item_id: params.content_ids[0], item_name: params.content_name, price: params.value }] : undefined
        });
      }
      if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: "ps_" + event, ...params });
    } catch (e) { /* never break the page for analytics */ }
  }

  /* ===================================================================
     04. SHARED RENDERERS
     =================================================================== */
  const AV_GRADS = [["#4F46E5", "#A855F7"], ["#FF6B2C", "#F59E0B"], ["#0EA5E9", "#4F46E5"], ["#10B981", "#0EA5E9"], ["#EC4899", "#8B5CF6"], ["#F43F5E", "#FB923C"]];
  function avatarHTML(name, photo, extraStyle = "") {
    if (photo) return `<span class="avatar" style="${extraStyle}"><img src="${esc(photo)}" alt="${esc(name)}" loading="lazy" width="80" height="80"></span>`;
    const initials = String(name).split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    const g = AV_GRADS[hash(name) % AV_GRADS.length];
    return `<span class="avatar" style="background:linear-gradient(135deg,${g[0]},${g[1]});${extraStyle}" aria-hidden="true">${esc(initials)}</span>`;
  }

  function thumbHTML(c, opts = {}) {
    if (c.thumbnail) return `<img src="${esc(c.thumbnail)}" alt="" loading="lazy" width="640" height="360">`;
    return `<div class="thumb-art" style="--c1:${c.theme[0]};--c2:${c.theme[1]}">
        <span class="thumb-art__icon">${icon(c.icon)}</span>
        <span class="thumb-art__kicker">${esc(catLabel(c.category))} · ${esc(c.level)}</span>
        <span class="thumb-art__title">${esc(opts.title || c.title)}</span>
      </div>`;
  }

  const badgeHTML = (b, cls = "") => (b ? `<span class="badge badge--${esc(b.toLowerCase())} ${cls}">${b === "Bestseller" ? "★ " : b === "Trending" ? "🔥 " : "✨ "}${esc(b)}</span>` : "");

  function cardHTML(c, i = 0) {
    return `<article class="ccard reveal" style="--d:${i % 3}">
      ${badgeHTML(c.badge, "ccard__badge")}
      <a class="ccard__thumb" href="${courseUrl(c)}" tabindex="-1" aria-hidden="true">
        ${thumbHTML(c)}
        <div class="ccard__peek"><p>You'll learn</p><ul>${c.outcomes.slice(0, 3).map((o) => `<li>${icon("check")}<span>${esc(o)}</span></li>`).join("")}</ul></div>
      </a>
      <div class="ccard__body">
        <div class="ccard__meta"><span>${icon("clock")}${esc(c.duration)}</span><span>${icon("book")}${c.lessons} lessons</span><span>${icon("globe")}${esc(c.language)}</span></div>
        <h3 class="ccard__title"><a href="${courseUrl(c)}">${esc(c.title)}</a></h3>
        <div class="ccard__social">
          <span class="rating">${starsHTML(1)}${c.rating}<small>(${num(c.ratingCount)})</small></span>
          <span>${num(c.learners)}+ learners</span>
        </div>
        <div class="ccard__inst">${avatarHTML(c.instructor.name, c.instructor.photo)}<span>by <b>${esc(c.instructor.name)}</b></span></div>
        <div class="ccard__foot">
          <div class="price"><span class="price__now">${inr(c.price)}</span><s class="price__was">${inr(c.originalPrice)}</s><span class="off-tag">${pctOff(c)}% OFF</span></div>
          <div class="ccard__actions">
            <a class="btn btn--cta btn--sm" href="${esc(c.enrollUrl)}" data-enroll="${esc(c.slug)}" aria-label="Enroll now in ${esc(c.title)}">Enroll Now</a>
            <a class="link-arrow" href="${courseUrl(c)}" aria-label="View details of ${esc(c.title)}">Details ${icon("arrow")}</a>
          </div>
        </div>
      </div>
    </article>`;
  }

  function emptyHTML(title, text, ctaHTML) {
    return `<div class="empty-state"><div class="empty-state__ic">${icon("search")}</div><h3>${esc(title)}</h3><p>${esc(text)}</p>${ctaHTML || ""}</div>`;
  }

  /* ===================================================================
     05. HEADER — sticky shrink, mega menu, mobile nav, active links
     =================================================================== */
  function initHeader() {
    const header = $("#header");
    const mbar = $("#mbar");
    const mbarAt = PAGE === "course" ? 420 : PAGE === "courses" ? 260 : 560;
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 8);
      if (mbar) mbar.classList.toggle("is-visible", y > mbarAt);
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    onScroll();

    /* Mega-menu + mobile-nav course lists */
    const megaItem = (c) => `<a class="mega__item" href="${courseUrl(c)}">
        <span class="mega__icon" style="background:linear-gradient(135deg,${c.theme[0]},${c.theme[1]})">${icon(c.icon)}</span>
        <span><span class="mega__title">${esc(c.title)}</span><span class="mega__meta"><b>${inr(c.price)}</b><s>${inr(c.originalPrice)}</s> · ${esc(c.duration)}</span></span>
      </a>`;
    const megaList = $("#mega-list");
    if (megaList) megaList.innerHTML = COURSES.map(megaItem).join("");
    const mnavCourses = $("#mnav-courses");
    if (mnavCourses) mnavCourses.innerHTML = COURSES.map(megaItem).join("");

    /* Mega dropdown behaviour: hover (mouse) + click/keyboard */
    const wrap = $(".has-mega");
    const btn = $("#mega-btn");
    if (wrap && btn) {
      let closeT;
      const open = () => { clearTimeout(closeT); wrap.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); };
      const close = () => { wrap.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); };
      btn.addEventListener("click", () => (wrap.classList.contains("is-open") ? close() : open()));
      if (window.matchMedia("(hover: hover)").matches) {
        wrap.addEventListener("mouseenter", open);
        wrap.addEventListener("mouseleave", () => { closeT = setTimeout(close, 160); });
      }
      wrap.addEventListener("keydown", (e) => { if (e.key === "Escape") { close(); btn.focus(); } });
      document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) close(); });
      wrap.addEventListener("focusout", (e) => { if (!wrap.contains(e.relatedTarget)) close(); });
    }

    /* Mobile full-screen nav */
    const burger = $("#burger");
    const mnav = $("#mnav");
    if (burger && mnav) {
      const closeBtn = $("[data-mnav-close]", mnav);
      const openNav = () => {
        mnav.classList.add("is-open"); mnav.removeAttribute("inert"); mnav.setAttribute("aria-hidden", "false");
        burger.setAttribute("aria-expanded", "true"); document.body.classList.add("no-scroll");
        setTimeout(() => closeBtn && closeBtn.focus(), 50);
      };
      const closeNav = () => {
        mnav.classList.remove("is-open"); mnav.setAttribute("inert", ""); mnav.setAttribute("aria-hidden", "true");
        burger.setAttribute("aria-expanded", "false"); document.body.classList.remove("no-scroll"); burger.focus();
      };
      burger.addEventListener("click", openNav);
      closeBtn && closeBtn.addEventListener("click", closeNav);
      mnav.addEventListener("click", (e) => { if (e.target.closest("a")) closeNav(); });
      mnav.addEventListener("keydown", (e) => { if (e.key === "Escape") closeNav(); trapFocus(e, mnav); });
    }

    /* Active nav-link highlighting (home page sections) */
    const links = $$(".nav__link[href*='#']");
    const sections = links.map((a) => document.getElementById(a.getAttribute("href").split("#")[1])).filter(Boolean);
    if (sections.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href").endsWith("#" + en.target.id)));
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach((s) => io.observe(s));
    }
  }

  function trapFocus(e, container) {
    if (e.key !== "Tab") return;
    const f = $$('a[href], button:not([disabled]), input, select, textarea, iframe, [tabindex]:not([tabindex="-1"])', container).filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ===================================================================
     06. ANNOUNCEMENT BAR + EVERGREEN COUNTDOWN
     =================================================================== */
  const Countdown = {
    KEY: "ps_offer_deadline",
    DAY: 864e5,
    /* Evergreen: each visitor gets a 24h window that rolls over daily. */
    deadline() {
      const now = Date.now();
      let d = parseInt(store.get(this.KEY), 10);
      if (!d || isNaN(d)) d = now + this.DAY;
      while (d <= now) d += this.DAY;
      store.set(this.KEY, String(d));
      return d;
    },
    init() {
      const els = $$("[data-countdown]");
      if (!els.length) return;
      if (!FEAT.countdown) { els.forEach((el) => (el.closest("[data-countdown-wrap]") || el).setAttribute("hidden", "")); return; }
      let end = this.deadline();
      const pad = (n) => String(n).padStart(2, "0");
      const tick = () => {
        let ms = end - Date.now();
        if (ms <= 0) { end = this.deadline(); ms = end - Date.now(); }
        const h = Math.floor(ms / 36e5), m = Math.floor((ms % 36e5) / 6e4), s = Math.floor((ms % 6e4) / 1e3);
        els.forEach((el) => {
          if (el.dataset.countdown === "text") { el.textContent = `${pad(h)}h : ${pad(m)}m : ${pad(s)}s`; return; }
          const H = $("[data-cd='h']", el), M = $("[data-cd='m']", el), S = $("[data-cd='s']", el);
          if (H) H.textContent = pad(h); if (M) M.textContent = pad(m); if (S) S.textContent = pad(s);
        });
      };
      tick();
      setInterval(tick, 1000);
    }
  };

  function initAnnouncement() {
    const bar = $("#announce");
    if (!bar) return;
    if (!FEAT.announcementBar || store.get("ps_announce_closed") === todayKey()) { bar.remove(); return; }
    bar.hidden = false;
    const msgEl = $("[data-announce-msg]", bar);
    const msgs = SITE.announcements || [];
    let i = 0;
    if (msgEl && msgs.length) {
      msgEl.textContent = msgs[0];
      if (msgs.length > 1 && !reduceMotion) {
        setInterval(() => {
          msgEl.classList.add("is-out");
          setTimeout(() => { i = (i + 1) % msgs.length; msgEl.textContent = msgs[i]; msgEl.classList.remove("is-out"); }, 350);
        }, 4500);
      }
    }
    const close = $("[data-announce-close]", bar);
    close && close.addEventListener("click", () => { store.set("ps_announce_closed", todayKey()); bar.remove(); });
  }

  /* "Only X seats left at this price" — stable per course per day */
  function seatsLeft(slug) {
    const key = "ps_seats_" + slug;
    try {
      const saved = JSON.parse(store.get(key) || "null");
      if (saved && saved.day === todayKey()) return saved.n;
    } catch (e) { /* ignore */ }
    const n = 6 + (hash(slug + todayKey()) % 13);
    store.set(key, JSON.stringify({ day: todayKey(), n }));
    return n;
  }

  /* ===================================================================
     07. SCROLL REVEAL + COUNT-UP
     =================================================================== */
  let revealIO = null;
  function initReveal(root = document) {
    const els = $$(".reveal:not(.is-in)", root);
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    if (!revealIO) {
      revealIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    els.forEach((el) => revealIO.observe(el));
  }

  function initCounters() {
    const els = $$("[data-count]");
    if (!els.length) return;
    const fmt = (el, v) => {
      const dec = parseInt(el.dataset.decimals || "0", 10);
      el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-IN");
    };
    const run = (el) => {
      const target = parseFloat(el.dataset.count);
      if (reduceMotion) return fmt(el, target);
      const dur = 1800, t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        fmt(el, target * (1 - Math.pow(1 - p, 4)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) return els.forEach(run);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.4 });
    els.forEach((el) => io.observe(el));
  }

  /* ===================================================================
     08. ACCORDIONS
     Markup: .acc[data-single] > .acc__item > h3 > button.acc__btn + .acc__panel
     =================================================================== */
  let accUid = 0;
  function setAcc(item, open) {
    const btn = $(".acc__btn", item), panel = $(".acc__panel", item);
    item.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    if (open) panel.removeAttribute("inert"); else panel.setAttribute("inert", "");
  }
  function initAccordions(root = document) {
    $$(".acc", root).forEach((acc) => {
      if (acc.dataset.ready) return;
      acc.dataset.ready = "1";
      const single = acc.hasAttribute("data-single");
      $$(".acc__item", acc).forEach((item) => {
        const btn = $(".acc__btn", item), panel = $(".acc__panel", item);
        const id = "acc-" + ++accUid;
        btn.id = id + "-btn"; panel.id = id + "-panel";
        btn.setAttribute("aria-controls", panel.id);
        panel.setAttribute("role", "region"); panel.setAttribute("aria-labelledby", btn.id);
        setAcc(item, item.classList.contains("is-open"));
        btn.addEventListener("click", () => {
          const willOpen = !item.classList.contains("is-open");
          if (single && willOpen) $$(".acc__item.is-open", acc).forEach((o) => o !== item && setAcc(o, false));
          setAcc(item, willOpen);
        });
      });
    });
  }

  /* ===================================================================
     09. MODALS (video + exit-intent) & LEAD FORM
     =================================================================== */
  const Modal = {
    lastFocus: null,
    open(modal) {
      this.lastFocus = document.activeElement;
      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add("is-open"));
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      const focusEl = $("[data-autofocus]", modal) || $(".modal__close", modal);
      setTimeout(() => focusEl && focusEl.focus(), 60);
      modal._key = (e) => { if (e.key === "Escape") this.close(modal); trapFocus(e, modal); };
      modal.addEventListener("keydown", modal._key);
    },
    close(modal) {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      modal.removeEventListener("keydown", modal._key);
      setTimeout(() => {
        modal.hidden = true;
        const frame = $(".video-frame", modal);
        if (frame) frame.innerHTML = ""; // stop the video
      }, 300);
      if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus();
    },
    init() {
      document.addEventListener("click", (e) => {
        const closer = e.target.closest("[data-modal-close]");
        if (closer) { const m = closer.closest(".modal"); if (m) this.close(m); }
      });
    }
  };

  function openVideo(id, vertical, title) {
    const modal = $("#video-modal");
    if (!modal) return;
    modal.classList.toggle("modal--vertical", !!vertical);
    // SWAP: video IDs live in courses-data.js. youtube-nocookie = privacy-friendly embed.
    $(".video-frame", modal).innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1" title="${esc(title || "Video")}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    Modal.open(modal);
  }
  function initVideoTriggers() {
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-video]");
      if (!t) return;
      e.preventDefault();
      openVideo(t.dataset.video, t.hasAttribute("data-vertical"), t.dataset.videoTitle || t.getAttribute("aria-label"));
    });
  }

  /* Exit-intent (desktop only, once per session, never after a sign-up) */
  function initExitIntent() {
    const modal = $("#exit-modal");
    if (!modal || !FEAT.exitIntent) return;
    const isDesktop = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;
    if (!isDesktop || store.get("ps_lead_done") || store.get("ps_exit_shown", true)) return;
    let armed = false;
    setTimeout(() => (armed = true), 8000); // don't fire immediately on landing
    const onLeave = (e) => {
      if (!armed || e.relatedTarget || e.clientY > 8) return;
      if ($(".modal.is-open")) return;
      store.set("ps_exit_shown", "1", true);
      document.removeEventListener("mouseout", onLeave);
      Modal.open(modal);
    };
    document.addEventListener("mouseout", onLeave);
  }

  function initLeadForm() {
    const form = $("#lead-form");
    if (!form) return;
    const rules = {
      name: (v) => v.trim().length >= 2 || "Please enter your name",
      whatsapp: (v) => {
        let d = v.replace(/\D/g, "");
        if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
        return /^[6-9]\d{9}$/.test(d) || "Enter a valid 10-digit WhatsApp number";
      },
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Enter a valid email address"
    };
    const validate = (input) => {
      const res = rules[input.name](input.value);
      const field = input.closest(".field");
      const err = $(".field__err", field);
      const ok = res === true;
      field.classList.toggle("has-error", !ok);
      input.setAttribute("aria-invalid", String(!ok));
      if (err) err.textContent = ok ? "" : res;
      return ok;
    };
    $$("input[name]", form).forEach((inp) => {
      inp.addEventListener("blur", () => inp.value && validate(inp));
      inp.addEventListener("input", () => inp.closest(".field").classList.contains("has-error") && validate(inp));
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const inputs = $$("input[name]", form);
      const allOk = inputs.map(validate).every(Boolean);
      if (!allOk) { const bad = $(".has-error input", form); bad && bad.focus(); return; }
      const payload = Object.fromEntries(new FormData(form).entries());
      payload.source = location.pathname + location.search;
      const btn = $("button[type=submit]", form);
      btn.disabled = true; btn.textContent = "Sending…";
      if (SITE.leadEndpoint) {
        try {
          await fetch(SITE.leadEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        } catch (err) { console.warn("[ProSync] lead endpoint failed", err); }
      } else {
        console.info("[ProSync] Demo mode — lead captured locally:", payload);
      }
      track("Lead", { content_name: SITE.freeResource });
      store.set("ps_lead_done", "1");
      form.hidden = true;
      const ok = $("#lead-success");
      if (ok) { ok.hidden = false; $(".btn", ok)?.focus(); }
    });
  }

  /* ===================================================================
     10. RECENT-ENROLLMENT TOAST
     =================================================================== */
  function initToast() {
    const toast = $("#toast");
    if (!toast || !FEAT.enrollToast || store.get("ps_toast_off", true)) return;
    const people = SITE.recentEnrollments || [];
    if (!people.length) return;
    let hideT, nextT;
    const show = () => {
      if (document.hidden || $(".modal.is-open") || $(".mnav.is-open")) return schedule();
      const p = people[Math.floor(Math.random() * people.length)];
      const c = COURSES[Math.floor(Math.random() * COURSES.length)];
      const mins = 2 + Math.floor(Math.random() * 40);
      $(".toast__ic", toast).style.background = `linear-gradient(135deg,${c.theme[0]},${c.theme[1]})`;
      $(".toast__ic", toast).innerHTML = icon(c.icon);
      $(".toast__text", toast).innerHTML = `<b>${esc(p.name)}</b> from ${esc(p.city)} just enrolled in <a href="${courseUrl(c)}"><b>${esc(c.title)}</b></a><span class="toast__time">${icon("check-circle")} Verified · ${mins} min ago</span>`;
      toast.classList.add("is-visible");
      hideT = setTimeout(() => { toast.classList.remove("is-visible"); schedule(); }, 6000);
    };
    const schedule = () => { clearTimeout(nextT); nextT = setTimeout(show, 15000 + Math.random() * 5000); };
    $(".toast__close", toast).addEventListener("click", () => {
      clearTimeout(hideT); clearTimeout(nextT);
      toast.classList.remove("is-visible");
      store.set("ps_toast_off", "1", true); // stay quiet for the rest of this visit
    });
    nextT = setTimeout(show, 9000);
  }

  /* ===================================================================
     11. ENROLL CLICK HANDLING — fires InitiateCheckout on every Enroll
     =================================================================== */
  function initEnrollClicks() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-enroll]");
      if (!a) return;
      const c = findCourse(a.dataset.enroll);
      if (c) {
        track("InitiateCheckout", { content_name: c.title, content_ids: [c.slug], content_type: "product", value: c.price, currency: "INR", num_items: 1 });
      }
      /* Guard: placeholder checkout links show a helpful note instead of a 404 */
      if (/REPLACE/.test(a.getAttribute("href") || "")) {
        e.preventDefault();
        devNotice("Checkout link not set yet — add your Razorpay link as <code>enrollUrl</code> in js/courses-data.js");
      }
    });
    /* WhatsApp clicks → Contact event */
    document.addEventListener("click", (e) => { if (e.target.closest("[data-wa]")) track("Contact", { method: "whatsapp" }); });
  }

  function devNotice(html) {
    let n = $("#dev-notice");
    if (!n) {
      n = document.createElement("div");
      n.id = "dev-notice"; n.className = "toast"; n.setAttribute("role", "status");
      n.style.cssText = "left:50%;transform:translateX(-50%);bottom:96px;padding-right:1rem;z-index:400";
      document.body.appendChild(n);
    }
    n.innerHTML = `<span class="toast__ic" style="background:var(--ink)">${icon("zap")}</span><span>${html}</span>`;
    n.classList.add("is-visible"); n.style.transform = "translateX(-50%)";
    clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove("is-visible"), 4500);
  }

  /* ===================================================================
     12. PAGE: HOME
     =================================================================== */
  function initHome() {
    /* Hero floating course cards */
    const hv = $("#hero-cards");
    if (hv) {
      hv.innerHTML = COURSES.slice(0, 2).map((c, i) => `<a class="hv-card hv-card--${i ? "b" : "a"}" href="${courseUrl(c)}" aria-label="${esc(c.title)}">
          <div class="hv-card__art thumb-art" style="--c1:${c.theme[0]};--c2:${c.theme[1]};position:relative">${badgeHTML(c.badge, "badge--dark")}<span class="thumb-art__icon" style="width:72px;height:72px">${icon(c.icon)}</span></div>
          <div class="hv-card__body"><div class="hv-card__title">${esc(c.title)}</div>
          <div class="hv-card__row"><span class="rating">${starsHTML(1)}${c.rating}</span><span>${num(c.learners)}+ learners</span><b>${inr(c.price)}</b></div></div>
        </a>`).join("");
    }

    /* Course grid with category filter */
    const grid = $("#home-grid"), tabs = $("#home-filters");
    if (grid && tabs) {
      const cats = [{ id: "all", label: "All" }, ...DATA.categories];
      tabs.innerHTML = cats.map((c, i) => {
        const n = c.id === "all" ? COURSES.length : COURSES.filter((x) => x.category === c.id).length;
        return `<button class="chip" type="button" aria-pressed="${i === 0}" data-cat="${c.id}">${esc(c.label)}<span class="count">${n}</span></button>`;
      }).join("");
      const render = (cat) => {
        const list = cat === "all" ? COURSES : COURSES.filter((c) => c.category === cat);
        grid.innerHTML = list.length ? list.map(cardHTML).join("") : emptyHTML(
          `${catLabel(cat)} courses are coming soon`,
          "We're recording new courses right now. Message us on WhatsApp and we'll tell you the day they launch (with an early-bird price).",
          `<a class="btn btn--primary" data-wa href="${waLink("Hi! Please notify me when the new " + catLabel(cat) + " course launches.")}" target="_blank" rel="noopener">${icon("whatsapp")}Notify me on WhatsApp</a>`
        );
        initReveal(grid);
      };
      tabs.addEventListener("click", (e) => {
        const b = e.target.closest(".chip");
        if (!b) return;
        $$(".chip", tabs).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        render(b.dataset.cat);
      });
      render("all");
    }

    /* Video testimonial carousel */
    const track_ = $("#vt-track");
    if (track_) {
      const grads = [["#4F46E5", "#A855F7"], ["#FF6B2C", "#DB2777"], ["#0EA5E9", "#4F46E5"], ["#10B981", "#0F766E"], ["#7C3AED", "#EC4899"], ["#F59E0B", "#EA580C"]];
      track_.innerHTML = (SITE.videoTestimonials || []).map((v, i) => {
        const g = grads[i % grads.length];
        return `<button class="vtest" type="button" role="listitem" style="--c1:${g[0]};--c2:${g[1]}" data-video="${esc(v.youtubeId)}" data-vertical aria-label="Play video testimonial from ${esc(v.name)}, ${esc(v.city)}: ${esc(v.result)}">
            ${v.poster ? `<img src="${esc(v.poster)}" alt="" loading="lazy" width="360" height="640">` : ""}
            <span class="vtest__big">${esc(v.result)}</span>
            <span class="vtest__play">${icon("play")}</span>
            <span class="vtest__name">${esc(v.name)} · ${esc(v.city)}</span>
            <span class="vtest__course">${esc(v.course)}</span>
          </button>`;
      }).join("");
      initCarousel(track_);
    }

    /* Mentor "Read my story" expander */
    const moreBtn = $("[data-more]");
    if (moreBtn) {
      const box = document.getElementById(moreBtn.getAttribute("aria-controls"));
      moreBtn.addEventListener("click", () => {
        const open = !box.classList.contains("is-open");
        box.classList.toggle("is-open", open);
        open ? box.removeAttribute("inert") : box.setAttribute("inert", "");
        moreBtn.setAttribute("aria-expanded", String(open));
        $(".label", moreBtn).textContent = open ? "Show less" : "Read my story";
      });
    }
  }

  /* Horizontal carousel: native scroll-snap (touch swipe) + buttons + mouse drag */
  function initCarousel(track_) {
    const wrap = track_.closest(".carousel");
    const prev = $("[data-carousel-prev]", wrap), next = $("[data-carousel-next]", wrap);
    const step = () => track_.clientWidth * 0.8;
    const update = () => {
      const max = track_.scrollWidth - track_.clientWidth - 2;
      if (prev) prev.disabled = track_.scrollLeft <= 2;
      if (next) next.disabled = track_.scrollLeft >= max;
    };
    prev && prev.addEventListener("click", () => track_.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" }));
    next && next.addEventListener("click", () => track_.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" }));
    track_.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    window.addEventListener("resize", update);
    update();

    /* Mouse drag (touch already swipes natively) */
    let down = false, startX = 0, startL = 0, moved = false;
    track_.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startL = track_.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) { moved = true; track_.classList.add("is-dragging"); }
      if (moved) track_.scrollLeft = startL - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      track_.classList.remove("is-dragging");
    });
    track_.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  }

  /* ===================================================================
     13. PAGE: ALL COURSES (search, chips, sort, empty state)
     =================================================================== */
  function initCoursesPage() {
    const grid = $("#cf-grid"), search = $("#cf-search"), chips = $("#cf-chips"), sort = $("#cf-sort"), count = $("#cf-count");
    if (!grid) return;
    const params = new URLSearchParams(location.search);
    const state = { q: params.get("q") || "", cat: params.get("cat") || "all", sort: params.get("sort") || "popular" };
    if (!["all", ...DATA.categories.map((c) => c.id)].includes(state.cat)) state.cat = "all";
    search.value = state.q;
    sort.value = state.sort;

    chips.innerHTML = [{ id: "all", label: "All" }, ...DATA.categories].map((c) => {
      const n = c.id === "all" ? COURSES.length : COURSES.filter((x) => x.category === c.id).length;
      return `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${c.id === state.cat}">${esc(c.label)}<span class="count">${n}</span></button>`;
    }).join("");

    const sorters = {
      popular: (a, b) => b.learners - a.learners,
      newest: (a, b) => new Date(b.dateAdded) - new Date(a.dateAdded),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating
    };

    const render = () => {
      const q = state.q.trim().toLowerCase();
      let list = COURSES.filter((c) => state.cat === "all" || c.category === state.cat);
      if (q) {
        list = list.filter((c) => [c.title, c.tagline, catLabel(c.category), c.level, c.instructor.name, ...c.outcomes].join(" ").toLowerCase().includes(q));
      }
      list = list.slice().sort(sorters[state.sort] || sorters.popular);
      count.innerHTML = `Showing <b>${list.length}</b> of ${COURSES.length} courses${q ? ` for “${esc(state.q)}”` : ""}`;
      grid.innerHTML = list.length ? list.map(cardHTML).join("") : emptyHTML(
        "No courses match your search",
        "Try a different keyword or category — or tell us what you want to learn and we'll point you to the right course.",
        `<div class="cta-row" style="margin-top:0"><button class="btn btn--ghost" type="button" id="cf-reset">Clear filters</button><a class="btn btn--primary" data-wa href="${waLink("Hi! I'm looking for a course on: " + state.q)}" target="_blank" rel="noopener">${icon("whatsapp")}Ask on WhatsApp</a></div>`
      );
      initReveal(grid);
      /* keep URL shareable */
      const p = new URLSearchParams();
      if (state.q) p.set("q", state.q);
      if (state.cat !== "all") p.set("cat", state.cat);
      if (state.sort !== "popular") p.set("sort", state.sort);
      history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
    };

    let t;
    search.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { state.q = search.value; render(); }, 160); });
    sort.addEventListener("change", () => { state.sort = sort.value; render(); });
    chips.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      state.cat = b.dataset.cat;
      $$(".chip", chips).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render();
    });
    grid.addEventListener("click", (e) => {
      if (!e.target.closest("#cf-reset")) return;
      state.q = ""; state.cat = "all"; search.value = "";
      $$(".chip", chips).forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.cat === "all")));
      render(); search.focus();
    });
    render();
  }

  /* ===================================================================
     14. PAGE: COURSE SALES PAGE (course.html?c=slug)
     =================================================================== */
  function setMeta(selector, attr, value) {
    let el = $(selector);
    if (!el) {
      el = document.createElement(selector.startsWith("link") ? "link" : "meta");
      const m = selector.match(/\[(\w+)="([^"]+)"\]/);
      if (m) el.setAttribute(m[1], m[2]);
      document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
  }

  const courseCanonical = (c) => SITE.url + "/course.html?c=" + encodeURIComponent(c.slug);

  function injectSchema(c) {
    const url = courseCanonical(c);
    const course = {
      "@context": "https://schema.org",
      "@type": "Course",
      name: c.title,
      description: c.tagline,
      url,
      inLanguage: c.language === "Hinglish" ? ["hi", "en"] : "en",
      educationalLevel: c.level,
      provider: { "@type": "Organization", name: SITE.brand, sameAs: SITE.url },
      offers: { "@type": "Offer", category: "Paid", price: c.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "PT" + c.duration.replace(/\s/g, "").toUpperCase(), instructor: { "@type": "Person", name: c.instructor.name } }
    };
    /* Google's rules allow rating markup only for genuine ratings */
    if (SITE.ratingsVerified) course.aggregateRating = { "@type": "AggregateRating", ratingValue: c.rating, ratingCount: c.ratingCount, bestRating: 5 };
    const crumbs = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [["Home", SITE.url + "/"], ["Courses", SITE.url + "/courses.html"], [c.title, url]]
        .map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item }))
    };
    const faq = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
    };
    [course, faq, crumbs].forEach((obj) => {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.textContent = JSON.stringify(obj);
      document.head.appendChild(s);
    });
  }

  function inlineCta(c, text) {
    return `<div class="inline-cta"><p>${text}</p><a class="btn btn--cta" href="${esc(c.enrollUrl)}" data-enroll="${esc(c.slug)}">Enroll Now · ${inr(c.price)} ${icon("arrow")}</a></div>`;
  }

  function enrollCardHTML(c) {
    const seats = seatsLeft(c.slug);
    const lessonsFree = c.curriculum.reduce((n, m) => n + m.lessons.filter((l) => l.preview).length, 0);
    return `<div class="enroll-card">
      <div class="price"><span class="price__now">${inr(c.price)}</span><s class="price__was">${inr(c.originalPrice)}</s><span class="off-tag">${pctOff(c)}% OFF</span></div>
      <div class="enroll-card__save">You save ${inr(c.originalPrice - c.price)} today</div>
      ${FEAT.countdown ? `<div class="enroll-card__timer" data-countdown-wrap>${icon("clock")} Offer price ends in <b data-countdown="text">--h : --m : --s</b></div>` : ""}
      ${FEAT.seatsLeft ? `<div class="seats">${icon("fire")}<span>Only ${seats} seats left at this price</span><span class="seats__bar" aria-hidden="true"><i style="width:${100 - seats * 4}%"></i></span></div>` : ""}
      <a class="btn btn--cta btn--lg btn--block" href="${esc(c.enrollUrl)}" data-enroll="${esc(c.slug)}">Enroll Now ${icon("arrow")}</a>
      <ul class="incl" role="list">
        <li>${icon("check")}${c.lessons} HD lessons · ${esc(c.duration)}</li>
        <li>${icon("check")}Lifetime access + free updates</li>
        <li>${icon("check")}${c.bonuses.length} bonuses worth ${inr(c.bonuses.reduce((s, b) => s + b.value, 0))}</li>
        <li>${icon("check")}Private community access</li>
        <li>${icon("check")}Certificate of completion</li>
        ${lessonsFree ? `<li>${icon("check")}${lessonsFree} free preview lessons</li>` : ""}
      </ul>
      <div class="trust-badges"><span>${icon("lock")}Secure Razorpay checkout</span><span>${icon("shield")}7-day refund guarantee</span></div>
      <p class="pay-logos">UPI · Cards · Netbanking · EMI available</p>
      <p class="enroll-card__help">Questions? <a data-wa href="${waLink("Hi! I have a question about " + c.title)}" target="_blank" rel="noopener">Chat on WhatsApp</a></p>
    </div>`;
  }

  function initCoursePage() {
    const root = $("#course-root");
    if (!root) return;
    const slug = new URLSearchParams(location.search).get("c") || COURSES[0].slug;
    const c = findCourse(slug);

    if (!c) {
      document.title = "Course not found | ProSync Edu";
      setMeta('meta[name="robots"]', "content", "noindex");
      root.innerHTML = `<div class="container notfound">${emptyHTML("We couldn't find that course", "The link may be outdated. Browse all our courses instead.", `<a class="btn btn--cta" href="courses.html">Browse all courses ${icon("arrow")}</a>`)}</div>`;
      return;
    }

    /* --- SEO: title, description, OG, canonical, JSON-LD --- */
    const desc = `${c.tagline} ${c.lessons} lessons in ${c.language}.`;
    document.title = `${c.title} — Online Course | ProSync Edu`;
    setMeta('meta[name="description"]', "content", desc);
    setMeta('meta[property="og:title"]', "content", `${c.title} | ProSync Edu`);
    setMeta('meta[property="og:description"]', "content", c.tagline);
    setMeta('meta[property="og:url"]', "content", courseCanonical(c));
    setMeta('link[rel="canonical"]', "href", courseCanonical(c));
    injectSchema(c);
    track("ViewContent", { content_name: c.title, content_ids: [c.slug], content_type: "product", value: c.price, currency: "INR" });

    const totalLessons = c.curriculum.reduce((n, m) => n + m.lessons.length, 0);
    const bonusTotal = c.bonuses.reduce((s, b) => s + b.value, 0);
    const related = COURSES.filter((x) => x.slug !== c.slug).sort((a, b) => (b.category === c.category) - (a.category === c.category)).slice(0, 3);
    const modMins = (m) => {
      const secs = m.lessons.reduce((s, l) => { const [mm, ss] = l.duration.split(":").map(Number); return s + mm * 60 + (ss || 0); }, 0);
      const h = Math.floor(secs / 3600), mi = Math.round((secs % 3600) / 60);
      return h ? `${h}h ${mi}m` : `${mi}m`;
    };

    root.innerHTML = `
    <div class="container cp-layout">
      <div class="cp-main">

        <!-- 1. HERO -->
        <header class="cp-hero">
          <nav aria-label="Breadcrumb"><ol class="breadcrumb">
            <li><a href="index.html">Home</a></li><li><a href="courses.html">Courses</a></li>
            <li><a href="courses.html?cat=${c.category}">${esc(catLabel(c.category))}</a></li>
            <li><span aria-current="page">${esc(c.title)}</span></li>
          </ol></nav>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap"><span class="badge">${icon(c.icon)}${esc(catLabel(c.category))}</span>${badgeHTML(c.badge)}</div>
          <h1>${esc(c.title)}</h1>
          <p class="cp-hero__tag">${esc(c.tagline)}</p>
          <div class="cp-hero__social">
            <span class="rating">${starsHTML(5)}${c.rating}<small>(${num(c.ratingCount)} ratings)</small></span>
            <span>${icon("users")} ${num(c.learners)}+ learners</span>
            <span class="inst-chip">${avatarHTML(c.instructor.name, c.instructor.photo)}<span>Taught by <b>${esc(c.instructor.name)}</b></span></span>
          </div>
          <div class="kmeta">
            <div class="kmeta__item">${icon("clock")}<span><b>${esc(c.duration)}</b>Duration</span></div>
            <div class="kmeta__item">${icon("book")}<span><b>${c.lessons} lessons</b>${c.curriculum.length} modules</span></div>
            <div class="kmeta__item">${icon("globe")}<span><b>${esc(c.language)}</b>Language</span></div>
            <div class="kmeta__item">${icon("bar")}<span><b>${esc(c.level)}</b>Level</span></div>
            <div class="kmeta__item">${icon("award")}<span><b>Certificate</b>On completion</span></div>
          </div>
          <button class="vpreview" type="button" data-video="${esc(c.previewVideo)}" aria-label="Watch the ${esc(c.title)} course preview">
            ${thumbHTML(c)}
            <span class="badge badge--dark vpreview__label">${icon("eye")} Free preview</span>
            <span class="vpreview__play">${icon("play")}</span>
          </button>
        </header>

        <!-- 3. WHAT YOU'LL LEARN -->
        <section class="cp-sec reveal" id="learn" aria-labelledby="learn-h">
          <h2 id="learn-h">What you'll learn</h2>
          <ul class="learn-grid" role="list">${c.outcomes.map((o) => `<li><span class="check-dot">${icon("check")}</span>${esc(o)}</li>`).join("")}</ul>
          ${inlineCta(c, `<b>Lifetime access</b> to all ${c.lessons} lessons — learn at your own pace.`)}
        </section>

        <!-- 4. WHO IT'S FOR / NOT FOR -->
        <section class="cp-sec reveal" id="fit" aria-labelledby="fit-h">
          <h2 id="fit-h">Is this course right for you?</h2>
          <div class="fit">
            <div class="fit__card fit__card--yes"><h3>${icon("check-circle")} Perfect for you if…</h3><ul role="list">${c.forWho.map((x) => `<li>${icon("check")}${esc(x)}</li>`).join("")}</ul></div>
            <div class="fit__card fit__card--no"><h3>${icon("x-circle")} Not for you if…</h3><ul role="list">${c.notFor.map((x) => `<li>${icon("x")}${esc(x)}</li>`).join("")}</ul></div>
          </div>
        </section>

        <!-- 5. CURRICULUM -->
        <section class="cp-sec reveal" id="curriculum" aria-labelledby="curr-h">
          <h2 id="curr-h">Course curriculum</h2>
          <div class="curr-head"><span><b>${c.curriculum.length} modules</b> · ${totalLessons} lessons shown · ${esc(c.duration)} total</span><button class="btn-text" type="button" id="expand-all" aria-pressed="false">Expand all</button></div>
          <div class="acc acc--curr" id="curr-acc">
            ${c.curriculum.map((m, i) => `<div class="acc__item${i === 0 ? " is-open" : ""}">
              <h3><button class="acc__btn" type="button"><span><span class="mod-num">${String(i + 1).padStart(2, "0")}</span>${esc(m.title)}<span class="mod-meta">${m.lessons.length} lessons · ${modMins(m)}</span></span><span class="acc__sign">${icon("plus")}</span></button></h3>
              <div class="acc__panel"><div class="acc__inner"><ul class="lessons" role="list">
                ${m.lessons.map((l) => l.preview
                  ? `<li class="lesson lesson--free">${icon("play")}<button class="lesson__title" type="button" data-video="${esc(c.previewVideo)}">${esc(l.title)}</button><span class="free-tag">Free preview</span><span class="lesson__dur">${esc(l.duration)}</span></li>`
                  : `<li class="lesson">${icon("lock")}<span class="lesson__title">${esc(l.title)}</span><span class="lesson__dur">${esc(l.duration)}</span></li>`).join("")}
              </ul></div></div>
            </div>`).join("")}
          </div>
          ${inlineCta(c, "Unlock every module today — <b>plus all future updates free</b>.")}
        </section>

        <!-- 6. INSTRUCTOR -->
        <section class="cp-sec reveal" id="instructor" aria-labelledby="inst-h">
          <h2 id="inst-h">Your instructor</h2>
          <div class="inst-card">
            <div class="inst-card__top">${avatarHTML(c.instructor.name, c.instructor.photo)}<div><h3>${esc(c.instructor.name)}</h3><p class="inst-card__role">${esc(c.instructor.role)}</p></div></div>
            <p>${esc(c.instructor.bio)}</p>
            <div class="inst-card__stats">${c.instructor.stats.map((s) => `<div class="mnum"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>
          </div>
        </section>

        <!-- 7. BONUSES + VALUE STACK -->
        <section class="cp-sec reveal" id="bonuses" aria-labelledby="bonus-h">
          <h2 id="bonus-h">${icon("gift")} Free bonuses when you enroll today</h2>
          <div class="bonus-grid">
            ${c.bonuses.map((b, i) => `<div class="bonus"><span class="bonus__ic">${icon(b.icon)}</span><div><div class="bonus__no">Bonus #${i + 1}</div><div class="bonus__title">${esc(b.title)}</div><div class="bonus__worth">Worth ${inr(b.value)}</div></div></div>`).join("")}
          </div>
          <div class="value-stack" role="table" aria-label="Total value">
            <div class="value-stack__row" role="row"><span role="cell">${esc(c.title)} (full course)</span><span role="cell">${inr(c.originalPrice)}</span></div>
            ${c.bonuses.map((b) => `<div class="value-stack__row" role="row"><span role="cell">${esc(b.title)}</span><span role="cell">${inr(b.value)}</span></div>`).join("")}
            <div class="value-stack__row value-stack__row--total" role="row"><span role="cell">Total value</span><span role="cell">${inr(c.originalPrice + bonusTotal)}</span></div>
            <div class="value-stack__row value-stack__row--you" role="row"><span role="cell">You pay today</span><span role="cell">${inr(c.price)}</span></div>
          </div>
          ${inlineCta(c, `Get <b>${inr(c.originalPrice + bonusTotal)}</b> worth of training for just <b>${inr(c.price)}</b>.`)}
        </section>

        <!-- 8. TESTIMONIALS (SWAP: real learner reviews) -->
        <section class="cp-sec reveal" id="reviews" aria-labelledby="rev-h">
          <h2 id="rev-h">Real people. Real results.</h2>
          <p class="cp-sec__sub">${starsHTML(5)} Rated ${c.rating}/5 by ${num(c.ratingCount)} learners</p>
          <div class="tgrid">${c.testimonials.map((t) => `<figure class="tcard"><span class="tcard__result">${icon("trending")} ${esc(t.result)}</span><blockquote>“${esc(t.text)}”</blockquote><figcaption class="review__who">${avatarHTML(t.name, "")}<span><b>${esc(t.name)}</b>${esc(t.city)}</span></figcaption></figure>`).join("")}</div>
        </section>

        <!-- 9. CERTIFICATE -->
        <section class="cp-sec reveal" id="certificate" aria-labelledby="cert-h">
          <h2 id="cert-h">Earn your certificate</h2>
          <div class="cert">
            <div class="cert__mock" aria-label="Sample certificate preview" role="img">
              <div class="cert__brand">PROSYNC EDU</div>
              <div class="cert__label">Certificate of completion</div>
              <div class="cert__name">Your Name</div>
              <div class="cert__course">has successfully completed <b>${esc(c.title)}</b></div>
              <div class="cert__foot"><span><span class="cert__sig">Amar Bedi</span><br>Founder, ProSync Edu</span><span class="cert__seal">${icon("award")}</span><span>ID: PS-${c.slug.toUpperCase().slice(0, 4)}-0001<br>learning.prosyncedu.com/verify</span></div>
            </div>
            <ul role="list">
              <li>${icon("check")}Share it on LinkedIn with one click</li>
              <li>${icon("check")}Unique ID that anyone can verify</li>
              <li>${icon("check")}Show clients and employers you've done the work</li>
            </ul>
          </div>
        </section>

        <!-- 10. FAQ -->
        <section class="cp-sec reveal" id="faq" aria-labelledby="faq-h">
          <h2 id="faq-h">Frequently asked questions</h2>
          <div class="acc" data-single>
            ${c.faqs.map((f, i) => `<div class="acc__item${i === 0 ? " is-open" : ""}"><h3><button class="acc__btn" type="button">${esc(f.q)}<span class="acc__sign">${icon("plus")}</span></button></h3><div class="acc__panel"><div class="acc__inner"><div class="acc__content">${esc(f.a)}</div></div></div></div>`).join("")}
          </div>
          ${inlineCta(c, "Still unsure? You're covered by our <b>7-day no-questions-asked refund</b>.")}
        </section>
      </div>

      <!-- 2. STICKY ENROLL CARD (desktop) -->
      <aside class="cp-aside" aria-label="Enroll in ${esc(c.title)}">${enrollCardHTML(c)}</aside>
    </div>

    <!-- 11. FINAL CTA -->
    <section class="section" style="padding-bottom:0">
      <div class="container">
        <div class="final-cta reveal">
          <h2>Start ${esc(c.title)} today — your future self will thank you</h2>
          <p>Pay once, learn for life. If it's not for you, get a full refund within 7 days.</p>
          ${FEAT.countdown ? `<div data-countdown-wrap><div class="cd" data-countdown role="timer" aria-label="Offer ends in"><div class="cd__unit"><b data-cd="h">00</b><span>Hours</span></div><div class="cd__unit"><b data-cd="m">00</b><span>Mins</span></div><div class="cd__unit"><b data-cd="s">00</b><span>Secs</span></div></div></div>` : ""}
          <div><a class="btn btn--cta btn--lg" href="${esc(c.enrollUrl)}" data-enroll="${esc(c.slug)}">Enroll Now for ${inr(c.price)} ${icon("arrow")}</a></div>
          <p class="cta-note" style="margin-top:1rem">${icon("shield")} Secure payment · 7-day refund · Instant access</p>
        </div>
      </div>
    </section>

    <!-- YOU MAY ALSO LIKE -->
    <section class="section related" aria-labelledby="rel-h" style="padding-top:0">
      <div class="container">
        <div class="section-head section-head--left"><span class="eyebrow">Keep learning</span><h2 id="rel-h">You may also like</h2></div>
        <div class="course-grid">${related.map(cardHTML).join("")}</div>
      </div>
    </section>`;

    /* Mobile sticky enroll bar */
    const mbar = $("#mbar");
    if (mbar) {
      mbar.innerHTML = `<div class="mbar__price"><b>${inr(c.price)}</b><small><s>${inr(c.originalPrice)}</s>${pctOff(c)}% OFF</small></div>
        <a class="btn btn--cta" href="${esc(c.enrollUrl)}" data-enroll="${esc(c.slug)}">Enroll Now ${icon("arrow")}</a>`;
    }

    /* Expand / collapse all modules */
    const expandBtn = $("#expand-all");
    expandBtn.addEventListener("click", () => {
      const open = expandBtn.getAttribute("aria-pressed") !== "true";
      $$("#curr-acc .acc__item").forEach((it) => setAcc(it, open));
      expandBtn.setAttribute("aria-pressed", String(open));
      expandBtn.textContent = open ? "Collapse all" : "Expand all";
    });
  }

  /* ===================================================================
     15. BOOT
     =================================================================== */
  function initCommon() {
    /* WhatsApp + login links from config */
    $$("[data-wa]").forEach((a) => { const h = a.getAttribute("href"); if (!h || h === "#" || h === "https://wa.me/" + SITE.whatsapp) a.href = waLink(a.dataset.waMsg); });
    $$("[data-login]").forEach((a) => (a.href = SITE.loginUrl));
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
    $$("[data-course-count]").forEach((el) => (el.textContent = COURSES.length));
    $$("[data-min-price]").forEach((el) => (el.textContent = inr(Math.min(...COURSES.map((c) => c.price)))));

    /* Broken image → neutral placeholder (keeps layout intact) */
    document.addEventListener("error", (e) => {
      const img = e.target;
      if (img.tagName !== "IMG" || img.dataset.fallback) return;
      img.dataset.fallback = "1";
      img.src = "https://placehold.co/600x600/EEF2FF/4F46E5?text=" + encodeURIComponent(img.alt || "ProSync Edu");
    }, true);
  }

  function boot() {
    initCommon();
    if (PAGE === "home") initHome();
    if (PAGE === "courses") initCoursesPage();
    if (PAGE === "course") initCoursePage();
    initHeader();
    initAnnouncement();
    Countdown.init();
    hydrateIcons();
    initReveal();
    initCounters();
    initAccordions();
    Modal.init();
    initVideoTriggers();
    initEnrollClicks();
    initLeadForm();
    initExitIntent();
    initToast();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
