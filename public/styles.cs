:root {
  --bg: #0c0c0d;
  --bg-soft: #141416;
  --ink: #f2f0ec;
  --ink-dim: #9b9791;
  --line: rgba(242, 240, 236, 0.12);
  --accent: #d8c9a8;
  --serif: "Fraunces", Georgia, serif;
  --sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --pad: clamp(1.25rem, 5vw, 5rem);
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--sans);
  font-weight: 300;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

a { color: inherit; text-decoration: none; }
h1, h2 { font-family: var(--serif); font-weight: 300; letter-spacing: -0.02em; }

.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.4rem var(--pad);
  backdrop-filter: blur(14px);
  background: linear-gradient(to bottom, rgba(12, 12, 13, 0.85), rgba(12, 12, 13, 0));
}

.nav__mark { font-size: 0.78rem; letter-spacing: 0.32em; font-weight: 500; }

.nav__links {
  display: flex;
  gap: clamp(1rem, 3vw, 2.5rem);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.nav__links a { color: var(--ink-dim); transition: color 0.25s ease; }
.nav__links a:hover { color: var(--ink); }

.hero {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 8rem var(--pad) 5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.hero__eyebrow {
  font-size: 0.72rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--accent);
  margin: 0 0 1.6rem;
}

.hero__title { font-size: clamp(3rem, 11vw, 8.5rem); line-height: 0.94; margin: 0 0 2rem; }
.hero__title em { font-style: italic; color: var(--accent); }

.hero__sub {
  max-width: 34ch;
  color: var(--ink-dim);
  font-size: clamp(0.95rem, 1.6vw, 1.1rem);
  margin: 0 0 2.5rem;
}

.hero__cta {
  align-self: flex-start;
  font-size: 0.8rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  border-bottom: 1px solid var(--line);
  padding-bottom: 0.5rem;
  transition: border-color 0.3s ease, color 0.3s ease;
}

.hero__cta:hover { border-color: var(--accent); color: var(--accent); }
.hero__cta span { display: inline-block; margin-left: 0.5rem; }

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  border-bottom: 1px solid var(--line);
  padding-bottom: 1rem;
  margin-bottom: 2.5rem;
}

.section-head h2 { font-size: clamp(1.6rem, 3vw, 2.4rem); margin: 0; }
.section-head__count { font-size: 0.75rem; letter-spacing: 0.2em; color: var(--ink-dim); }

.work, .film, .about, .contact {
  padding: clamp(4rem, 10vw, 8rem) var(--pad);
  max-width: 1200px;
  margin: 0 auto;
}

.film { border-top: 1px solid var(--line); }

.film-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(1rem, 2.5vw, 2rem);
}

.film-card {
  margin: 0;
  cursor: pointer;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.film-card.is-in { opacity: 1; transform: none; }

.film-card__media {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 2px;
  background: var(--bg-soft);
}

.film-card__play {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 62px;
  height: 62px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(4px);
  display: grid;
  place-items: center;
  transition: transform 0.3s ease, background 0.3s ease;
}

.film-card__play::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 14px solid #fff;
  border-top: 9px solid transparent;
  border-bottom: 9px solid transparent;
  margin-left: 4px;
}

.film-card:hover .film-card__play { transform: scale(1.08); background: rgba(0, 0, 0, 0.45); }
.film-card.is-placeholder .film-card__play { opacity: 0.5; }

.film-card figcaption {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.8rem;
  font-size: 0.85rem;
}

.film-card figcaption strong { font-weight: 400; }
.film-card figcaption span { color: var(--ink-dim); font-size: 0.75rem; }

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(0.75rem, 1.6vw, 1.4rem);
}

.tile {
  margin: 0;
  position: relative;
  cursor: zoom-in;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.tile.is-in { opacity: 1; transform: none; }
.tile--wide { grid-column: span 2; }
.tile--tall { grid-row: span 2; }

.tile__media {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 2px;
  background: var(--bg-soft);
}

.tile--tall .tile__media { aspect-ratio: 3 / 4; height: 100%; }

.tile__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.5s ease;
}

.tile:hover .tile__media img { transform: scale(1.04); }

.tile__media span {
  position: absolute;
  bottom: 0.9rem;
  left: 1rem;
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  color: rgba(255, 255, 255, 0.55);
  z-index: 2;
}

.tile figcaption {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.7rem;
  font-size: 0.82rem;
  color: var(--ink);
}

.tile figcaption span { color: var(--ink-dim); font-size: 0.75rem; }

.ph { background-size: cover; background-position: center; }

.ph::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);
  background-size: 4px 4px;
  mix-blend-mode: overlay;
}

.ph-1 { background-image: linear-gradient(135deg, #3a2f22 0%, #8a6f4a 45%, #d8c9a8 100%); }
.ph-2 { background-image: linear-gradient(160deg, #1d2530 0%, #46586b 60%, #9aa9b8 100%); }
.ph-3 { background-image: linear-gradient(120deg, #2b2320 0%, #6b4f42 50%, #c08a63 100%); }
.ph-4 { background-image: linear-gradient(200deg, #232a26 0%, #4a5f52 55%, #a8b8a6 100%); }
.ph-5 { background-image: linear-gradient(145deg, #2a2430 0%, #5a4a68 55%, #b9a6c4 100%); }
.ph-6 { background-image: linear-gradient(170deg, #101418 0%, #2f3d4a 55%, #7d93a3 100%); }
.ph-about { background-image: linear-gradient(135deg, #2a2620 0%, #6b5f4a 55%, #c4b393 100%); }

.about {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: center;
  border-top: 1px solid var(--line);
}

.about h2 { font-size: clamp(1.6rem, 3vw, 2.4rem); margin: 0 0 1.5rem; }
.about p { color: var(--ink-dim); max-width: 46ch; margin: 0 0 1.1rem; }

.about__list { list-style: none; padding: 0; margin: 2rem 0 0; border-top: 1px solid var(--line); }

.about__list li {
  display: flex;
  gap: 1.5rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--line);
  font-size: 0.88rem;
}

.about__list span {
  min-width: 6rem;
  color: var(--accent);
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  padding-top: 0.2rem;
}

.about__media { aspect-ratio: 4 / 5; border-radius: 2px; position: relative; overflow: hidden; }

.contact { text-align: center; border-top: 1px solid var(--line); }
.contact h2 { font-size: clamp(2rem, 6vw, 4rem); margin: 0 0 1rem; }
.contact p { color: var(--ink-dim); margin: 0 0 2.5rem; }

.contact__mail {
  display: inline-block;
  font-family: var(--serif);
  font-size: clamp(1.1rem, 3vw, 1.9rem);
  border-bottom: 1px solid var(--line);
  padding-bottom: 0.4rem;
  transition: color 0.3s ease, border-color 0.3s ease;
}

.contact__mail:hover { color: var(--accent); border-color: var(--accent); }

.contact__socials {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 3rem;
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-dim);
}

.contact__socials a:hover { color: var(--ink); }

.footer {
  display: flex;
  justify-content: space-between;
  padding: 2rem var(--pad);
  border-top: 1px solid var(--line);
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  color: var(--ink-dim);
}

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(8, 8, 9, 0.96);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(1rem, 5vw, 4rem);
  animation: fade 0.25s ease;
}

.lightbox[hidden] { display: none; }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }

.lightbox__inner { max-width: 1000px; width: 100%; }

.lightbox__media {
  aspect-ratio: 3 / 2;
  border-radius: 2px;
  position: relative;
  overflow: hidden;
}

.lightbox__media img { width: 100%; height: 100%; object-fit: contain; }

.lightbox__media iframe,
.lightbox__media video {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  background: #000;
}

.lightbox__note { text-align: center; color: var(--accent); font-size: 0.8rem; margin-top: 0.6rem; }

.lightbox__caption { text-align: center; color: var(--ink-dim); font-size: 0.85rem; margin-top: 1.2rem; }

.lightbox__close {
  position: absolute;
  top: 1rem;
  right: 1.5rem;
  background: none;
  border: 0;
  color: var(--ink);
  font-size: 2.2rem;
  line-height: 1;
  cursor: pointer;
  opacity: 0.6;
}

.lightbox__close:hover { opacity: 1; }

@media (max-width: 860px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
  .tile--wide { grid-column: span 2; }
  .tile--tall { grid-row: span 1; }
  .tile--tall .tile__media { aspect-ratio: 4 / 3; }
  .about { grid-template-columns: 1fr; }
  .about__media { aspect-ratio: 16 / 10; order: -1; }
}

@media (max-width: 700px) {
  .film-grid { grid-template-columns: 1fr; }
}

@media (max-width: 560px) {
  .grid { grid-template-columns: 1fr; }
  .tile--wide { grid-column: span 1; }
  .nav__links { gap: 1rem; font-size: 0.7rem; }
  .footer { flex-direction: column; gap: 0.5rem; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .tile, .film-card { opacity: 1; transform: none; transition: none; }
  .tile__media img { transition: none; }
}
