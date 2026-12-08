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
    i.addEventListener("error", () => i.remove());
    d.appendChild(i);
  }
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

  bar.appendChild(logo);
  bar.appendChild(nav);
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
    '<span>© ' + new Date().getFullYear() + ' Malachi Clark</span>';
}

/* ---------- slideshow centring ---------- */

function slideIndex(track) {
  const slides = Array.from(track.querySelectorAll(".media"));
  if (!slides.length) return 0;
  const center = track.scrollLeft + track.clientWidth / 2;
  let best = 0;
  let bestDist = Infinity;
  slides.forEach((s, i) => {
    const c = s.offsetLeft + s.clientWidth / 2;
    const d = Math.abs(c - center);
    if (d < bestDist) { bestDist = d; best = i; }
  });
  return best;
}

function centerSlide(track, index) {
  const slides = track.querySelectorAll(".media");
  const slide = slides[index];
  if (!slide) return;
  const target = slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
  track.scrollTo({ left: Math.max(0, target), behavior: "auto" });
}

function initSlideshow(track) {
  const recenter = () => centerSlide(track, slideIndex(track));

  requestAnimationFrame(() => centerSlide(track, 0));

  const firstImg = track.querySelector("img");
  if (firstImg) {
    if (firstImg.complete) recenter();
    else firstImg.addEventListener("load", recenter, { once: true });
  }

  let t;
  window.addEventListener("resize", () => {
    clearTimeout(t);
    t = setTimeout(recenter, 120);
  });

  const prev = document.getElementById("slidePrev");
  const next = document.getElementById("slideNext");
  const step = () => {
    const first = track.querySelector(".media");
    return first ? first.getBoundingClientRect().width + 20 : 400;
  };

  if (prev) prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  if (next) next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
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
    initSlideshow(track);
  }

  const grid = document.getElementById("collageGrid");
  if (grid) (h.bestPhotos || []).forEach((file) => grid.appendChild(media(file, "")));
}

function renderPage(data, slug) {
  const page = (data.pages || []).find((p) => p.slug === slug);
  const title = document.getElementById("pageTitle");
  if (page && title) title.textContent = page.title;
  const grid = document.getElementById("collageGrid");
  if (grid && page) (page.images || []).forEach((file) => grid.appendChild(media(file, "")));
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

  const slug = document.body.dataset.page;
  if (!slug || slug === "home") {
    renderHome(data);
    renderWork();
  } else if (slug === "social") {
    renderSocial(data);
  } else {
    renderPage(data, slug);
  }
})();
