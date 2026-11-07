/* ============================================================
   YOUR DETAILS — EDIT THIS SECTION ONLY
   ------------------------------------------------------------
   Everything on the website (name, photo, links, email) is
   filled in automatically from the values below.

   PHOTO: put your picture in the "public/images" folder
          (for example public/images/profile.jpg) and set
          photo: "/images/profile.jpg"
          Leave it as "" to show your initials instead.
   ============================================================ */
const CONFIG = {
  name: "Althuri Hemanth Kumar",
  photo: "/images/profile.png",
  github: "https://github.com/AHemanth-Kumar2009",
  linkedin: "https://www.linkedin.com/in/hemanth-kumar-72b899432",
  email: "a.hemanth0105@gmail.com",
};

/* Placeholders used when a value above is left empty */
const PLACEHOLDERS = {
  github: "https://github.com/yourusername",
  linkedin: "https://www.linkedin.com/",
  email: "your.email@example.com",
};

/* ============================================================
   1. FILL IN PERSONAL DETAILS
   ============================================================ */
function getInitials(name) {
  const clean = name.replace(/[\[\]]/g, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "YN";
  const first = parts[0][0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

function applyConfig() {
  const name = CONFIG.name.trim() || "[YOUR NAME]";

  // Name + initials
  document.querySelectorAll("[data-name]").forEach((el) => (el.textContent = name));
  document.querySelectorAll("[data-initials]").forEach((el) => (el.textContent = getInitials(name)));
  document.title = `${name} | B.Tech Student & Aspiring AI Engineer`;

  // Links
  const links = {
    github: CONFIG.github || PLACEHOLDERS.github,
    linkedin: CONFIG.linkedin || PLACEHOLDERS.linkedin,
    email: `mailto:${CONFIG.email || PLACEHOLDERS.email}`,
  };
  document.querySelectorAll("[data-link]").forEach((el) => {
    el.href = links[el.dataset.link];
  });

  // Text shown on the contact cards
  const display = {
    github: CONFIG.github ? CONFIG.github.replace(/^https?:\/\/(www\.)?/, "") : "Add your GitHub URL",
    linkedin: CONFIG.linkedin ? CONFIG.linkedin.replace(/^https?:\/\/(www\.)?/, "") : "Add your LinkedIn URL",
    email: CONFIG.email || PLACEHOLDERS.email,
  };
  document.querySelectorAll("[data-display]").forEach((el) => {
    el.textContent = display[el.dataset.display];
  });

  // Profile photo (falls back to initials if missing or broken)
  const img = document.getElementById("profilePhoto");
  const fallback = document.getElementById("photoFallback");
  if (CONFIG.photo) {
    img.alt = `Photo of ${name}`;
    img.onload = () => { img.hidden = false; fallback.hidden = true; };
    img.onerror = () => { img.hidden = true; fallback.hidden = false; };
    img.src = CONFIG.photo;

    // Same photo inside the opening animation ring
    const introPhoto = document.getElementById("introPhoto");
    if (introPhoto) {
      introPhoto.onload = () => {
        introPhoto.hidden = false;
        document.querySelector(".intro__initials")?.setAttribute("hidden", "");
      };
      introPhoto.src = CONFIG.photo;
    }
  }

  document.getElementById("year").textContent = new Date().getFullYear();
}

/* ============================================================
   2. INTRO ANIMATION
   Plays on every visit, then slides away to reveal the site.
   ============================================================ */
function playIntro() {
  const intro = document.getElementById("intro");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reduceMotion ? 200 : 2600;
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    intro.classList.add("is-done");
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
    setTimeout(() => intro.remove(), 1000);
  };

  const timer = setTimeout(finish, duration);
  document.getElementById("introSkip")?.addEventListener("click", () => {
    clearTimeout(timer);
    finish();
  });
}

/* ============================================================
   3. NAVIGATION (mobile menu, scroll style, active link)
   ============================================================ */
function setupNav() {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");

  const closeMenu = () => {
    menu.classList.remove("is-open");
    nav.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    nav.classList.toggle("menu-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  // Add background to nav after scrolling
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Highlight the nav link of the section on screen
  const links = menu.querySelectorAll("a");
  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

/* ============================================================
   4. FADE-IN ON SCROLL
   ============================================================ */
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => observer.observe(el));
}

/* ---------- Start ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  setupNav();
  setupReveal();
  playIntro();
});
