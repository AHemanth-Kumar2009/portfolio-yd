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
  items.forEach((el) => {
    // Cards in the same row appear one after another
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.transitionDelay = `${siblings.indexOf(el) * 90}ms`;
    observer.observe(el);
  });
}

/* ============================================================
   5. EXTRA ANIMATIONS
   ============================================================ */
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Split the intro name into letters so they can appear one by one
function splitIntroName() {
  const el = document.getElementById("introName");
  if (!el || prefersReducedMotion()) return;
  const text = el.textContent.trim();
  el.textContent = "";
  [...text].forEach((ch, i) => {
    const span = document.createElement("span");
    span.className = "char";
    span.style.setProperty("--i", i);
    span.textContent = ch === " " ? "\u00a0" : ch;
    el.appendChild(span);
  });
  el.classList.add("is-split");
}

// Typing effect that cycles through honest roles in the hero
function setupTyping() {
  const el = document.getElementById("typedRole");
  if (!el || prefersReducedMotion()) return;
  const roles = ["Aspiring AI Engineer", "Python Learner", "Web Development Explorer", "Hackathon Participant"];
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = false;

  const tick = () => {
    const word = roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    el.textContent = word.slice(0, charIndex);

    let delay = deleting ? 45 : 85;
    if (!deleting && charIndex === word.length) { deleting = true; delay = 2200; }
    else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 400; }
    setTimeout(tick, delay);
  };
  setTimeout(() => { deleting = true; tick(); }, 4500);
}

const canHover = () => window.matchMedia("(hover: hover)").matches;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

// Photo motion: 3D tilt toward the mouse anywhere in the hero,
// floating chips move at different depths, and a shine on hover
function setupPhotoTilt() {
  const hero = document.querySelector(".hero");
  const wrap = document.querySelector(".hero__photo-wrap");
  const photo = document.querySelector(".hero__photo");
  if (!hero || !wrap || !photo || prefersReducedMotion() || !canHover()) return;
  const chips = [...document.querySelectorAll(".hero__chip")];

  hero.addEventListener("mousemove", (e) => {
    const rect = wrap.getBoundingClientRect();
    // -1 … 1 relative to the photo center (clamped so far-away mouse doesn't over-tilt)
    const x = clamp((e.clientX - (rect.left + rect.width / 2)) / rect.width, -1, 1);
    const y = clamp((e.clientY - (rect.top + rect.height / 2)) / rect.height, -1, 1);
    photo.style.setProperty("--ry", `${x * 12}deg`);
    photo.style.setProperty("--rx", `${-y * 12}deg`);
    // Chips drift opposite to the mouse for a layered depth effect
    chips.forEach((chip, i) => {
      const depth = i === 0 ? 14 : -10;
      chip.style.translate = `${x * depth}px ${y * depth}px`;
    });
  });
  hero.addEventListener("mouseleave", () => {
    photo.style.setProperty("--ry", "0deg");
    photo.style.setProperty("--rx", "0deg");
    chips.forEach((chip) => (chip.style.translate = "0 0"));
  });

  wrap.addEventListener("mouseenter", () => wrap.classList.add("is-hovered"));
  wrap.addEventListener("mouseleave", () => wrap.classList.remove("is-hovered"));
}

// Photo moves slightly slower than the page while scrolling (parallax)
function setupPhotoParallax() {
  const wrap = document.querySelector(".hero__photo-wrap");
  if (!wrap || prefersReducedMotion()) return;
  const update = () => {
    const y = Math.min(window.scrollY, window.innerHeight);
    wrap.style.translate = `0 ${y * 0.12}px`;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

// Buttons are gently pulled toward the cursor
function setupMagneticButtons() {
  if (prefersReducedMotion() || !canHover()) return;
  document.querySelectorAll(".hero__actions .btn, .contact .btn, .nav__cta").forEach((btn) => {
    btn.classList.add("magnetic");
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.2;
      const y = (e.clientY - r.top - r.height / 2) * 0.3;
      btn.style.translate = `${x}px ${y}px`;
    });
    btn.addEventListener("mouseleave", () => (btn.style.translate = "0 0"));
  });
}

// Soft spotlight follows the mouse inside skill and project cards
function setupCardSpotlight() {
  if (prefersReducedMotion() || !canHover()) return;
  document.querySelectorAll(".skill-card, .project-card").forEach((card) => {
    card.classList.add("spotlight");
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

// Top bar fills as the page is scrolled
function setupScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* ---------- Start ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  splitIntroName();
  setupNav();
  setupReveal();
  setupTyping();
  setupPhotoTilt();
  setupPhotoParallax();
  setupMagneticButtons();
  setupCardSpotlight();
  setupScrollProgress();
  playIntro();
});
