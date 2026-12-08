(function () {
  "use strict";

  var C = window.siteContent;
  if (!C) return;

  var root = document.documentElement;
  root.classList.add("js");
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SVGNS = "http://www.w3.org/2000/svg";
  var LANGS = C.languages.map(function (l) { return l.code; });
  var lang = C.defaultLang;

  // ---------- helpers ----------
  var $ = function (id) { return document.getElementById(id); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };
  var tr = function (value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang] || value[C.defaultLang] || "";
  };
  var byPath = function (path) {
    return path.split(".").reduce(function (o, k) { return o ? o[k] : undefined; }, C);
  };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  var svgEl = function (tag, attrs) {
    var n = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  };
  var useIcon = function (id) {
    var s = svgEl("svg", { "aria-hidden": "true" });
    s.appendChild(svgEl("use", { href: "#" + id }));
    return s;
  };
  var photo = function (name, size) { return "media/photos/" + name + "-" + size + ".webp"; };
  var waLink = function (text) {
    return "https://wa.me/" + C.contacts.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  };

  var toastTimer = 0;
  var toast = function (msg) {
    var t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2000);
  };

  // ---------- language ----------
  var pickInitialLang = function () {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) > -1) return fromUrl;
    var saved = store.get("locale");
    if (LANGS.indexOf(saved) > -1) return saved;
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) > -1 ? nav : C.defaultLang;
  };

  var setMeta = function (sel, attr, value) {
    var n = document.querySelector(sel);
    if (n && value) n.setAttribute(attr, value);
  };

  var applySeo = function () {
    var title = tr(C.seo.title);
    var desc = tr(C.seo.description);
    var url = C.siteUrl + (lang === C.defaultLang ? "" : "?lang=" + lang);
    document.title = title;
    setMeta('meta[name="description"]', "content", desc);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", desc);
    setMeta('meta[property="og:locale"]', "content", C.seo.locale[lang]);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);
  };

  var renderLangSwitch = function () {
    var box = $("lang");
    box.textContent = "";
    C.languages.forEach(function (l) {
      var b = el("button", "", l.label);
      b.type = "button";
      b.lang = l.code;
      b.title = l.name;
      b.setAttribute("aria-label", l.name);
      b.setAttribute("aria-pressed", l.code === lang ? "true" : "false");
      b.addEventListener("click", function () {
        if (l.code === lang) return;
        setLang(l.code, true);
      });
      box.appendChild(b);
    });
  };

  var setLang = function (code, byUser) {
    lang = code;
    root.lang = code;
    if (byUser) {
      store.set("locale", code);
      var url = new URL(location.href);
      if (code === C.defaultLang) url.searchParams.delete("lang"); else url.searchParams.set("lang", code);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var v = tr(byPath(n.getAttribute("data-i18n")));
      if (v) n.textContent = v;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) {
      var v = tr(byPath(n.getAttribute("data-i18n-aria")));
      if (v) n.setAttribute("aria-label", v);
    });
    applySeo();
    renderLangSwitch();
    renderAll();
  };

  // ---------- theme ----------
  var setupTheme = function () {
    var btn = $("themeToggle");
    var mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
    btn.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      store.set("theme", next);
    });
    if (mq && mq.addEventListener) {
      mq.addEventListener("change", function (e) {
        if (!store.get("theme")) root.dataset.theme = e.matches ? "dark" : "light";
      });
    }
  };

  // ---------- header & menu ----------
  var setupHeader = function () {
    var header = document.querySelector(".site-header");
    var btn = $("menuToggle");
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 40); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var close = function () { header.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
    btn.addEventListener("click", function () {
      var open = header.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".nav a").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

    // highlight the section in view
    if ("IntersectionObserver" in window) {
      var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      ["routes", "services", "how", "gallery", "contacts"].forEach(function (id) { if ($(id)) io.observe($(id)); });
    }
  };

  // ---------- sections ----------
  var renderFacts = function () {
    var box = $("facts");
    box.textContent = "";
    var inner = el("div", "facts-inner reveal");
    C.ui.facts.forEach(function (f) {
      var d = el("div", "fact");
      d.appendChild(el("b", "", f.value));
      d.appendChild(el("span", "", tr(f.label)));
      inner.appendChild(d);
    });
    box.appendChild(inner);
  };

  /** Horizontal route strip: Tbilisi -> stops -> destination, drawn when it scrolls into view */
  var routeStrip = function (route) {
    var names = [{ en: "Tbilisi", ru: "Тбилиси", ka: "თბილისი" }].concat(route.stops);
    var n = names.length;
    var W = 600, H = 44;
    var pts = names.map(function (_, i) {
      return { x: ((i + 0.5) / n) * W, y: i % 2 ? 14 : 30 };
    });
    var d = "M" + pts[0].x + " " + pts[0].y;
    for (var i = 1; i < n; i++) {
      var a = pts[i - 1], b = pts[i], mx = (a.x + b.x) / 2;
      d += " C" + mx + " " + a.y + " " + mx + " " + b.y + " " + b.x + " " + b.y;
    }
    var wrap = el("div", "route-strip");
    var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "none", "aria-hidden": "true" });
    svg.appendChild(svgEl("path", { d: d, class: "strip-base", "vector-effect": "non-scaling-stroke" }));
    var line = svgEl("path", { d: d, class: "strip-line draw-on-view", "vector-effect": "non-scaling-stroke" });
    svg.appendChild(line);
    var track = el("div", "strip-track");
    track.appendChild(svg);
    pts.forEach(function (p, i) {
      var dot = el("i", i === n - 1 ? "strip-dot end" : "strip-dot");
      dot.style.left = (p.x / W) * 100 + "%";
      dot.style.top = p.y + "px";
      track.appendChild(dot);
    });
    wrap.appendChild(track);
    var labels = el("div", "strip-labels");
    labels.style.gridTemplateColumns = "repeat(" + n + ", minmax(0, 1fr))";
    names.forEach(function (nm) { labels.appendChild(el("span", "", tr(nm))); });
    wrap.appendChild(labels);
    // Narrow screens: one readable line instead of squeezed columns
    wrap.appendChild(el("p", "strip-text", names.map(tr).join(" · ")));
    return wrap;
  };

  var renderRoutes = function () {
    var list = $("routesList");
    list.textContent = "";
    C.routes.forEach(function (r) {
      var card = el("article", "route reveal");
      var media = el("div", "route-media");
      var img = el("img");
      img.src = photo(r.photo, 1200);
      img.srcset = photo(r.photo, 640) + " 640w, " + photo(r.photo, 1200) + " 1200w";
      img.sizes = "(max-width: 820px) 100vw, 55vw";
      img.alt = tr(r.title);
      img.loading = "lazy";
      img.decoding = "async";
      media.appendChild(img);
      var badge = el("span", "route-badge");
      badge.appendChild(el("span", "", r.distance + " " + tr(C.ui.routes.km) + " " + tr(C.ui.routes.fromTbilisi)));
      badge.appendChild(el("i"));
      badge.appendChild(el("span", "", tr(r.duration)));
      media.appendChild(badge);

      var body = el("div", "route-body");
      body.appendChild(el("h3", "", tr(r.title)));
      body.appendChild(el("p", "", tr(r.text)));
      body.appendChild(routeStrip(r));
      var ask = el("a", "route-ask");
      ask.href = waLink(tr(r.title) + ": " + tr(C.ui.routes.ask));
      ask.target = "_blank";
      ask.rel = "noopener";
      ask.appendChild(el("span", "", tr(C.ui.routes.ask)));
      ask.appendChild(useIcon("i-arrow"));
      body.appendChild(ask);

      card.appendChild(media);
      card.appendChild(body);
      list.appendChild(card);
    });
  };

  // Line icons drawn with the same stroke so they can animate on hover
  var ICONS = {
    bus: '<path class="draw" d="M10 12h30a5 5 0 0 1 5 5v19H6V16a4 4 0 0 1 4-4Z"/><path class="draw" d="M6 24h39M14 12v12m11-12v12m11-12v12"/><circle class="wheel" cx="15" cy="40" r="4"/><circle class="wheel" cx="37" cy="40" r="4"/>',
    crossover: '<path class="draw" d="M5 32h42l-1-6-7-2-6-8H16l-7 8-4 2Z"/><path class="draw" d="M17 16l-4 8h24l-5-8"/><circle class="wheel" cx="15" cy="34" r="4.5"/><circle class="wheel" cx="37" cy="34" r="4.5"/>',
    rentalBus: '<path class="draw" d="M8 13h26a6 6 0 0 1 6 6v17H8Z"/><path class="draw" d="M40 22h4l3 6v8h-7M13 20h20M13 27h20"/><circle class="wheel" cx="15" cy="38" r="4"/><circle class="wheel" cx="36" cy="38" r="4"/>',
    car: '<path class="draw" d="M8 30h36v-6l-6-3-5-7H19l-6 7-5 3Z"/><path class="draw" d="M30 8h10v10M40 8l-8 8"/><circle class="wheel" cx="16" cy="32" r="4"/><circle class="wheel" cx="36" cy="32" r="4"/>'
  };

  var renderServices = function () {
    var list = $("servicesList");
    list.textContent = "";
    C.services.forEach(function (s) {
      var card = el("article", "service reveal");
      var icon = svgEl("svg", { viewBox: "0 0 52 48", class: "service-icon", "aria-hidden": "true" });
      icon.innerHTML = ICONS[s.icon] || ICONS.bus;
      card.appendChild(icon);
      card.appendChild(el("h3", "", tr(s.title)));
      card.appendChild(el("p", "", tr(s.text)));
      list.appendChild(card);
    });
  };

  var renderSteps = function () {
    var list = $("stepsList");
    list.textContent = "";
    C.ui.how.steps.forEach(function (s, i) {
      var li = el("li", "step reveal");
      li.appendChild(el("div", "step-num", String(i + 1)));
      li.appendChild(el("h3", "", tr(s.title)));
      li.appendChild(el("p", "", tr(s.text)));
      list.appendChild(li);
    });
  };

  var renderGallery = function () {
    var list = $("galleryList");
    list.textContent = "";
    C.gallery.forEach(function (g, i) {
      var b = el("button", "shot reveal");
      b.type = "button";
      var img = el("img");
      img.src = photo(g.photo, i % 4 === 0 || i % 4 === 3 ? 1200 : 640);
      img.srcset = photo(g.photo, 640) + " 640w, " + photo(g.photo, 1200) + " 1200w";
      img.sizes = i % 4 === 0 || i % 4 === 3 ? "(max-width: 700px) 100vw, 66vw" : "(max-width: 700px) 50vw, 33vw";
      img.alt = tr(g.caption);
      img.loading = "lazy";
      img.decoding = "async";
      b.appendChild(img);
      b.appendChild(el("span", "", tr(g.caption)));
      b.addEventListener("click", function () { openLightbox(g); });
      list.appendChild(b);
    });
  };

  var openLightbox = function (g) {
    var dlg = $("lightbox");
    $("lightboxImg").src = photo(g.photo, 1200);
    $("lightboxImg").alt = tr(g.caption);
    var credit = C.credits.filter(function (c) { return c.photo === g.photo; })[0];
    $("lightboxCaption").textContent = tr(g.caption) + (credit ? " · " + credit.author + ", " + credit.license : "");
    if (typeof dlg.showModal === "function") dlg.showModal();
    else window.open(photo(g.photo, 1200), "_blank");
  };

  var renderContacts = function () {
    var list = $("contactList");
    list.textContent = "";
    var items = [];
    if (C.contacts.phone) items.push({ icon: "i-phone", label: C.ui.contacts.phone, text: C.contacts.phone, href: "tel:" + C.contacts.phone.replace(/\s/g, ""), copy: C.contacts.phone });
    if (C.contacts.whatsapp) items.push({ icon: "i-whatsapp", label: "WhatsApp", text: "+" + C.contacts.whatsapp.replace(/^(\d{3})(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4"), href: waLink(), external: true });
    if (C.contacts.email) items.push({ icon: "i-mail", label: C.ui.contacts.email, text: C.contacts.email, href: "mailto:" + C.contacts.email, copy: C.contacts.email });
    if (C.contacts.telegram) items.push({ icon: "i-arrow", label: "Telegram", text: "@" + C.contacts.telegram, href: "https://t.me/" + C.contacts.telegram, external: true });
    if (C.contacts.instagram) items.push({ icon: "i-arrow", label: "Instagram", text: "Instagram", href: C.contacts.instagram, external: true });

    items.forEach(function (it) {
      var li = el("li", "contact-item reveal");
      li.appendChild(useIcon(it.icon));
      var d = el("div");
      d.appendChild(el("small", "", tr(it.label)));
      var a = el("a", "", it.text);
      a.href = it.href;
      if (it.external) { a.target = "_blank"; a.rel = "noopener"; }
      d.appendChild(a);
      li.appendChild(d);
      if (it.copy) {
        var c = el("button", "icon-btn copy-btn");
        c.type = "button";
        c.setAttribute("aria-label", tr(C.ui.contacts.copy) + ": " + it.copy);
        c.appendChild(useIcon("i-copy"));
        c.addEventListener("click", function () {
          var done = function () { toast(tr(C.ui.contacts.copied)); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(it.copy).then(done, function () {});
        });
        li.appendChild(c);
      }
      list.appendChild(li);
    });

    document.querySelectorAll(".js-whatsapp").forEach(function (a) { a.href = waLink(); });
  };

  var renderCredits = function () {
    var list = $("creditsList");
    list.textContent = "";
    C.credits.forEach(function (c) {
      var li = el("li");
      var a = el("a", "", c.author + " · " + c.license);
      a.href = c.url;
      a.target = "_blank";
      a.rel = "noopener";
      var label = C.routes.concat(C.gallery).filter(function (x) { return x.photo === c.photo; })[0];
      li.appendChild(el("span", "", (label ? tr(label.title || label.caption) : tr(C.ui.video.title)) + ": "));
      li.appendChild(a);
      list.appendChild(li);
    });
    $("copyright").textContent = "© " + new Date().getFullYear() + " " + C.brand + ". " + tr(C.ui.footer.rights);
  };

  var renderVideo = function () {
    var v = C.video;
    if (!v || !v.youtubeId) { $("videoCard").parentElement.hidden = true; return; }
    $("videoCard").href = v.url;
  };

  // ---------- effects ----------
  var revealObserver = null;
  var setupReveal = function () {
    var targets = document.querySelectorAll(".reveal:not(.in)");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (n) { n.classList.add("in"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add("in");
          en.target.querySelectorAll(".draw-on-view").forEach(drawPath);
          revealObserver.unobserve(en.target);
        });
      }, { rootMargin: "0px 0px -40px 0px", threshold: 0 });
    }
    targets.forEach(function (n, i) {
      n.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms";
      revealObserver.observe(n);
    });
  };

  /** Animate a path from 0 to full length */
  var drawPath = function (p) {
    if (reduceMotion || !p.getTotalLength) return;
    var len = p.getTotalLength();
    p.style.transition = "none";
    p.style.strokeDasharray = len;
    p.style.strokeDashoffset = len;
    p.getBoundingClientRect();
    p.style.transition = "stroke-dashoffset 1.6s cubic-bezier(.4,.1,.2,1) .25s";
    p.style.strokeDashoffset = "0";
  };

  /** Topographic contour lines: concentric wobbly rings around two "summits" */
  var drawTopo = function (svg) {
    var w = svg.clientWidth || 1200, h = svg.clientHeight || 600;
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.textContent = "";
    var seed = svg.getAttribute("data-topo") === "contacts" ? 3 : 1;
    var peaks = [
      { x: w * (seed === 1 ? 0.85 : 0.12), y: h * 0.25, rings: 11 },
      { x: w * (seed === 1 ? 0.08 : 0.9), y: h * 0.95, rings: 8 }
    ];
    peaks.forEach(function (pk, pi) {
      for (var r = 1; r <= pk.rings; r++) {
        var base = r * Math.min(w, h) * 0.075;
        var d = "";
        var steps = 72;
        for (var s = 0; s <= steps; s++) {
          var t = (s / steps) * Math.PI * 2;
          var wob = 1
            + 0.09 * Math.sin(3 * t + seed + pi + r * 0.35)
            + 0.05 * Math.sin(5 * t + r * 0.6 + seed * 2)
            + 0.03 * Math.cos(7 * t + pi * 1.7);
          var x = pk.x + Math.cos(t) * base * wob * 1.35;
          var y = pk.y + Math.sin(t) * base * wob;
          d += (s ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
        }
        svg.appendChild(svgEl("path", { d: d + "Z" }));
      }
    });
  };

  var setupTopo = function () {
    var svgs = document.querySelectorAll("svg.topo");
    var redraw = function () { svgs.forEach(drawTopo); };
    redraw();
    var t = 0;
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(redraw, 200); });
  };

  /** Parallax for the hero ridges */
  var setupParallax = function () {
    var ridges = document.querySelectorAll(".ridge[data-depth]");
    if (reduceMotion || !ridges.length) {
      var hero = document.querySelector(".hero-ridges");
      if (reduceMotion && hero && hero.pauseAnimations) hero.pauseAnimations();
      return;
    }
    var ticking = false;
    var update = function () {
      var y = Math.min(window.scrollY, 900);
      ridges.forEach(function (r) {
        r.style.transform = "translateY(" + (-y * parseFloat(r.getAttribute("data-depth"))).toFixed(1) + "px)";
      });
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
  };

  var setupLightbox = function () {
    var dlg = $("lightbox");
    $("lightboxClose").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  };

  // ---------- boot ----------
  var renderAll = function () {
    renderFacts();
    renderRoutes();
    renderServices();
    renderSteps();
    renderGallery();
    renderVideo();
    renderContacts();
    renderCredits();
    setupReveal();
  };

  setupTheme();
  setupHeader();
  setupLightbox();
  setLang(pickInitialLang(), false);
  setupTopo();
  setupParallax();
})();
