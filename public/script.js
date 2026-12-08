document.getElementById("year").textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(".tile, .film-card");

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("is-in"), i * 70);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  revealItems.forEach((el) => io.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-in"));
}

const lightbox = document.getElementById("lightbox");
const lightboxMedia = document.getElementById("lightboxMedia");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeBtn = document.getElementById("lightboxClose");
let lastFocused = null;

function isDirectVideo(url) {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

function openLightbox(el) {
  const videoUrl = el.dataset.video;
  const media = el.querySelector(".tile__media, .film-card__media");
  const img = media ? media.querySelector("img") : null;

  lightboxMedia.innerHTML = "";

  if (videoUrl) {
    if (isDirectVideo(videoUrl)) {
      const video = document.createElement("video");
      video.src = videoUrl;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      lightboxMedia.appendChild(video);
    } else {
      const iframe = document.createElement("iframe");
      iframe.src = videoUrl + (videoUrl.includes("?") ? "&" : "?") + "autoplay=1";
      iframe.allow = "autoplay; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      lightboxMedia.appendChild(iframe);
    }
  } else if (img) {
    const clone = document.createElement("img");
    clone.src = img.currentSrc || img.src;
    clone.alt = img.alt || "";
    lightboxMedia.appendChild(clone);
  } else if (media) {
    const div = document.createElement("div");
    div.className = media.className;
    div.style.height = "100%";
    lightboxMedia.appendChild(div);
  }

  lightboxCaption.textContent = el.dataset.caption || "";

  if (el.classList.contains("film-card") && !videoUrl) {
    const note = document.createElement("p");
    note.className = "lightbox__note";
    note.textContent = "Video not linked yet — add an embed URL to data-video on this card.";
    lightboxMedia.after(note);
  }

  lastFocused = document.activeElement;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  closeBtn.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxMedia.innerHTML = "";
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".tile, .film-card").forEach((el) => {
  el.addEventListener("click", () => openLightbox(el));
  el.setAttribute("tabindex", "0");
  el.setAttribute("role", "button");
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(el);
    }
  });
});

closeBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});
