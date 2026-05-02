declare const VANTA: any;

type Theme = "light" | "dark";

const html = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const header = document.querySelector(".site-header");
const heroEl = document.getElementById("hero-bg");
const mobileToggle = document.querySelector<HTMLElement>(".nav-mobile-toggle");
const navLinks = document.querySelector(".nav-links");

let vantaEffect: any = null;

const VANTA_THEMES: Record<Theme, Record<string, number>> = {
  light: { color: 0x0891b2, backgroundColor: 0xf1f5f9, points: 8, maxDistance: 22, spacing: 18 },
  dark: { color: 0x22d3ee, backgroundColor: 0x08080f, points: 9, maxDistance: 23, spacing: 17 },
};

function getVantaConfig(theme: string) {
  return {
    el: heroEl,
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.0,
    minWidth: 200.0,
    scale: 1.0,
    scaleMobile: 1.0,
    showDots: true,
    ...(VANTA_THEMES[theme as Theme] ?? VANTA_THEMES.dark),
  };
}

function initVanta(theme: string) {
  if (!heroEl || typeof VANTA === "undefined") return;
  try {
    vantaEffect = VANTA.NET(getVantaConfig(theme));
  } catch (e) {
    console.warn("Vanta.js initialization failed:", e);
  }
}

function updateVanta(theme: string) {
  if (!heroEl || typeof VANTA === "undefined") return;
  if (vantaEffect) {
    vantaEffect.destroy();
    vantaEffect = null;
  }
  initVanta(theme);
}

function getPreferredTheme(): string {
  return localStorage.getItem("theme") || "dark";
}

function setTheme(theme: string) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  updateVanta(theme);
}

setTheme(getPreferredTheme());

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });
}

function onScroll() {
  if (header) {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(navLinks.classList.contains("open")));
  });

  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");

if (revealElements.length > 0 && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          entry.target.querySelectorAll(".reveal").forEach((child) => {
            child.classList.add("revealed");
          });
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

const typewriterEl = document.getElementById("typewriter");
if (typewriterEl) {
  const phrases = ["building", "beekeeping", "running", "traveling", "snowboarding", "learning"];
  for (let i = phrases.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [phrases[i], phrases[j]] = [phrases[j]!, phrases[i]!];
  }
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typewriterTick() {
    const current = phrases[phraseIndex]!;

    if (!deleting) {
      typewriterEl!.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typewriterTick, 1500 + Math.random() * 1500);
        return;
      }
      setTimeout(typewriterTick, 80 + Math.random() * 40);
    } else {
      typewriterEl!.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typewriterTick, 400);
        return;
      }
      setTimeout(typewriterTick, 40 + Math.random() * 20);
    }
  }

  setTimeout(typewriterTick, 1000);
}

if (heroEl) {
  const tryInitVanta = () => {
    if (typeof VANTA !== "undefined") {
      initVanta(getPreferredTheme());
    } else {
      setTimeout(tryInitVanta, 100);
    }
  };
  tryInitVanta();
}

window.addEventListener("beforeunload", () => {
  if (vantaEffect) vantaEffect.destroy();
});
