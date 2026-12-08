const $ = (s, r = document) => r.querySelector(s);

const logoHref = (data) => (data && data.logo) || "/LogoTrans.svg";

function applyFavicon(href) {
  document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]').forEach((l) => l.remove());
  const link = document.createElement("link");
  link.rel = "icon";
  link.type = href.toLowerCase().endsWith(".svg") ? "image/svg+xml" : "image/png";
  link.href = href;
  document.head.appendChild(link);
}

function media(file, alt) {
  const d = document.createElement("div");
  d.className = "media";
  if (file) {
    const i = document.createElement("img");
    i.src = "/images/" + file;
    i.alt = alt || "";
    i.loading = "lazy";
    i.decoding = "async";
    i.addEventListener("error", () => i.remove());
    d.appendChild(i);
  }
  return d;
}

/* a tile that removes itself if the photo doesn't exist */
function autoMedia(file) {
  const d = document.createElement("div");
  d.className = "media media--auto";
  const i = document.createElement("img");
  i.src = "/images/" + file;
  i.alt = "";
  i.loading = "lazy";
  i.decoding = "async";
  i.addEventListener("error", () => d.remove());
  d.appendChild(i);
  return d;
}

function renderTopbar(data) {
  const bar = document.getElementById("topbar");
  if (!bar) return;

  const logo = document.createElement("a");
  logo.className = "logo";
  logo.href = "/";
  const img = document.createElement("img");
  img.src = logoHref(data);
  img.alt = "Malachi Clark";
  img.addEventListener("error", () => img.remove());
  logo.appendChild(img);

  const nav = document.createElement("nav");
  nav.className = "nav";
  const here = location.pathname.replace(/\/$/, "") || "/";
  (data.nav || []).forEach((item) => {
    const a = document.createElement("a");
    a.href = item.href;
    a.textContent = item.label;
    const target = item.href.replace(/\/$/, "") || "/";
    if (here === target) a.classList.add("is-active");
    nav.appendChild(a);
  });

  const burger = document.createElement("button");
  burger.className = "burger";
  burger.type = "button";
  burger.setAttribute("aria-label", "Menu");
  burger.setAttribute("aria-expanded", "false");
  burger.innerHTML = "<span></span><span></span><span></span>";
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });

  bar.appendChild(logo);
  bar.appendChild(nav);
  bar.appendChild(burger);
}

function renderWork() {
  const w = document.getElementById("workSection");
  if (!w) return;
  w.innerHTML =
    '<h2 class="work__title">WORK WITH ME</h2>' +
    '<div class="work__contact">' +
    '<div><span class="label">PHONE</span><a href="tel:+16822266373">(682) 226-6373</a></div>' +
    '<div><span class="label">EMAIL</span><a href="mailto:Malachi@MalachiShotThat.org">Malachi@MalachiShotThat.org</a></div>' +
    '</div>';
}

function renderFooter() {
  const f = document.getElementById("siteFooter");
  if (!f) return;
  f.innerHTML =
    '<a href="mailto:Malachi@MalachiShotThat.org">Malachi@MalachiShotThat.org</a>' +
    '<div class="site-footer__right">' +
    '<a href="https://www.instagram.com/malachishotthat" target="_blank" rel="noopener">Instagram</a>' +
    '<span>© ' + new Date().getFullYear() + ' Malachi Clark</span>' +
    '</div>';
}

/* ---------- splash: phones only ---------- */
function isPhone() {
  const ua = navigator.userAgent || "";
  if (/iPhone|iPod|Android.*Mobile|Windows Phone|BlackBerry|Opera Mini/i.test(ua)) return true;
  return window.matchMedia("(max-width: 820px) and (pointer: coarse)").matches;
}

function initSplash(data) {
  const cfg = data.splash;
  if (!cfg || !cfg.video) return;
  if (!isPhone()) return;
  if (sessionStorage.getItem("splashSeen") === "1") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const overlay = document.createElement("div");
  overlay.className = "splash";

  const video = document.createElement("video");
  video.src = "/" + cfg.video;
  video.muted = true;
  video.defaultMuted = true;
  video.autoplay = true;
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("muted", "");
  video.preload = "auto";
  if (cfg.poster) video.poster = "/" + cfg.poster;

  const skip = document.createElement("button");
  skip.className = "splash__skip";
  skip.type = "button";
  skip.textContent = "Skip";

  overlay.appendChild(video);
  overlay.appendChild(skip);
  document.body.appendChild(overlay);
  document.body.style.overflow = "hidden";

  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    try { sessionStorage.setItem("splashSeen", "1"); } catch (e) {}
    overlay.classList.add("is-done");
    document.body.style.overflow = "";
    setTimeout(() => overlay.remove(), 600);
  };

  video.addEventListener("ended", done);
  video.addEventListener("error", done);
  skip.addEventListener("click", done);
  setTimeout(done, 9000);

  const p = video.play();
  if (p && p.catch) p.catch(done);
}

/* ---------- slideshow ---------- */
function setupSlideshow(track) {
  const viewport = track.parentElement;
  const slides = () => Array.from(track.querySelectorAll(".media"));
  let index = 0;

  const apply = () => {
    const list = slides();
    if (!list.length) return;
    index = Math.max(0, Math.min(index, list.length - 1));
    const s = list[index];
    const offset = s.offsetLeft - (viewport.clientWidth - s.clientWidth) / 2;
    track.style.transform = "translateX(" + (-offset) + "px)";
  };

  requestAnimationFrame(apply);
  window.addEventListener("load", apply);
  window.addEventListener("resize", apply);
  window.addEventListener("orientationchange", () => setTimeout(apply, 250));

  if ("ResizeObserver" in window) {
    new ResizeObserver(apply).observe(viewport);
  }

  const prev = document.getElementById("slidePrev");
  const next = document.getElementById("slideNext");
  if (prev) prev.addEventListener("click", () => { index -= 1; apply(); });
  if (next) next.addEventListener("click", () => { index += 1; apply(); });
}

/* ---------- full-screen viewer ---------- */
function initLightbox() {
  let box = document.getElementById("lightbox");
  if (!box) {
    box = document.createElement("div");
    box.className = "lightbox";
    box.id = "lightbox";

    const img = document.createElement("img");
    const btn = document.createElement("button");
    btn.className = "lightbox__close";
    btn.setAttribute("aria-label", "Close");
    btn.textContent = "×";

    box.appendChild(img);
    box.appendChild(btn);
    document.body.appendChild(box);
  }

  const img = box.querySelector("img");

  const open = (src, alt) => {
    img.src = src;
    img.alt = alt || "";
    box.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  box.querySelector(".lightbox__close").addEventListener("click", close);
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  document.addEventListener("click", (e) => {
    const target = e.target.closest(".collage__grid img");
    if (!target) return;
    open(target.currentSrc || target.src, target.alt);
  });
}

/* ---------- save deterrents ---------- */
function protectImages() {
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest("img")) e.preventDefault();
  });
  document.addEventListener("dragstart", (e) => {
    if (e.target.closest("img")) e.preventDefault();
  });
}

function renderHome(data) {
  const h = data.home || {};

  const f = document.querySelector('[data-img="feature"]');
  if (f && h.feature) f.appendChild(media(h.feature.file, h.feature.label));

  const p = document.querySelector('[data-img="portrait"]');
  if (p && h.portrait) p.appendChild(media(h.portrait.file, ""));

  const track = document.getElementById("slideTrack");
  if (track) {
    (h.slideshow || []).forEach((file) => track.appendChild(media(file, "")));
    setupSlideshow(track);
  }

  const grid = document.getElementById("collageGrid");
  if (grid) (h.bestPhotos || []).forEach((file) => grid.appendChild(media(file, "")));
}

/* every sub-page: look for slug-1.jpg through slug-50.jpg */
function renderPage(data, slug) {
  const page = (data.pages || []).find((p) => p.slug === slug);
  const title = document.getElementById("pageTitle");
  if (title && page) title.textContent = page.title;

  const grid = document.getElementById("collageGrid");
  if (!grid) return;

  const base = page ? page.slug : slug;
  for (let i = 1; i <= 50; i++) {
    grid.appendChild(autoMedia(base + "-" + i + ".jpg"));
  }
}

function renderSocial(data) {
  const social = data.social || {};

  const linkBox = document.getElementById("socialLink");
  if (linkBox && social.link && social.link.href) {
    const a = document.createElement("a");
    a.href = social.link.href;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = social.link.label || "See all Short Form Content Here";
    linkBox.appendChild(a);
  }

  const grid = document.getElementById("socialGrid");
  if (!grid) return;

  const list = social.embeds || [];
  list.forEach((url) => {
    const bq = document.createElement("blockquote");
    bq.className = "instagram-media";
    bq.setAttribute("data-instgrm-permalink", url);
    bq.setAttribute("data-instgrm-version", "14");
    grid.appendChild(bq);
  });

  if (list.length) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.instagram.com/embed.js";
    document.body.appendChild(s);
  }
}

async function load() {
  try {
    const r = await fetch("/gallery.json", { cache: "no-cache" });
    return await r.json();
  } catch (e) {
    return {};
  }
}

(async function init() {
  const data = await load();
  applyFavicon(logoHref(data));
  renderTopbar(data);
  renderFooter();
  initLightbox();
  protectImages();

  const slug = document.body.dataset.page;
  if (!slug || slug === "home") {
    initSplash(data);
    renderHome(data);
    renderWork();
  } else if (slug === "social") {
    renderSocial(data);
  } else {
    renderPage(data, slug);
  }
})();
