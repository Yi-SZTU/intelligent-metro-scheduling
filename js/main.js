// ============================================================================
// Intelligent Metro Train Scheduling — Clean Promo & Carousel Controller
// ============================================================================

import { I18N } from "./i18n.js";
import { DispatchCanvasController } from "./canvas-engine.js";

let currentLang = "en";
let activeHeroSlide = 0;
let heroTimer = null;
let heroPaused = false;
let activeS1Slide = 0;
let activeS4Slide = 0;
let canvasCtrl = null;

const HERO_INTERVAL_MS = 5500;

const S1_IMAGES = [
  "./assets/hero-01-dispatch.webp",
  "./assets/ws-live-headway-td.webp",
  "./assets/ws-human-review.webp",
];

const S4_IMAGES = [
  "./assets/hero-04-manual-edit.webp",
  "./assets/ws-manual-sheet.webp",
];

function updateHeroSlideUI(resetAnim = false) {
  const slides = I18N[currentLang].heroSlides;
  const meta = slides[activeHeroSlide];

  document.querySelectorAll("[data-hero-slide]").forEach((tab, idx) => {
    const isActive = idx === activeHeroSlide;
    if (resetAnim && isActive) {
      tab.classList.remove("active");
      // Reflow so CSS progress bar animation restarts cleanly
      void tab.offsetWidth;
    }
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  document.querySelectorAll(".carousel-slide").forEach((img, idx) => {
    img.classList.toggle("active", idx === activeHeroSlide);
  });

  const badgeEl = document.getElementById("hero-slide-badge");
  const capEl = document.getElementById("hero-slide-caption");
  const linkEl = document.getElementById("hero-slide-link");
  if (badgeEl) badgeEl.textContent = meta.badge;
  if (capEl) capEl.textContent = meta.caption;
  if (linkEl) linkEl.setAttribute("href", meta.href);
}

function goToHeroSlide(idx) {
  const total = 4;
  activeHeroSlide = ((idx % total) + total) % total;
  updateHeroSlideUI(true);
  restartHeroAutoplay();
}

function restartHeroAutoplay() {
  if (heroTimer) clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    if (!heroPaused) {
      activeHeroSlide = (activeHeroSlide + 1) % 4;
      updateHeroSlideUI(true);
    }
  }, HERO_INTERVAL_MS);
}

function initHeroCarousel() {
  const carouselEl = document.getElementById("hero-carousel");
  if (!carouselEl) return;

  document.querySelectorAll("[data-hero-slide]").forEach((tab) => {
    tab.addEventListener("click", () => {
      goToHeroSlide(Number(tab.getAttribute("data-hero-slide")));
    });
  });

  const prevBtn = document.getElementById("hero-prev");
  const nextBtn = document.getElementById("hero-next");
  if (prevBtn) prevBtn.addEventListener("click", () => goToHeroSlide(activeHeroSlide - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goToHeroSlide(activeHeroSlide + 1));

  carouselEl.addEventListener("mouseenter", () => {
    heroPaused = true;
    carouselEl.classList.add("paused");
  });

  carouselEl.addEventListener("mouseleave", () => {
    heroPaused = false;
    carouselEl.classList.remove("paused");
  });

  updateHeroSlideUI(true);
  restartHeroAutoplay();
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  const dict = I18N[lang];
  if (dict.pageTitle) {
    document.title = dict.pageTitle;
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.getElementById("lang-en").classList.toggle("active", lang === "en");
  document.getElementById("lang-zh").classList.toggle("active", lang === "zh");

  const adaptiveSvg = document.getElementById("s1-adaptive-svg");
  if (adaptiveSvg) {
    adaptiveSvg.src =
      lang === "zh"
        ? "./assets/adaptive-objective-zh.svg"
        : "./assets/adaptive-objective-en.svg";
  }

  const archSvg = document.getElementById("arch-3layer-svg");
  if (archSvg) {
    archSvg.src =
      lang === "zh"
        ? "./assets/arch-3layer-zh.svg"
        : "./assets/arch-3layer-en.svg";
  }

  const engineSvg = document.getElementById("sim-engine-svg");
  if (engineSvg) {
    engineSvg.src =
      lang === "zh"
        ? "./assets/simulation-engine-zh.svg"
        : "./assets/simulation-engine-en.svg";
  }

  updateHeroSlideUI(false);
  renderNeuralCards();
  if (canvasCtrl) {
    canvasCtrl.setLanguage(lang);
  }
}

function renderNeuralCards() {
  const cards = I18N[currentLang].neuralCards;
  const container = document.getElementById("neural-cards");
  if (!container) return;

  container.innerHTML = cards
    .map(
      (c) => `
      <div class="neural-card" style="border-top: 3px solid ${c.color};">
        <div class="neural-card-head">
          <h3 style="color: ${c.color};">${c.title}</h3>
          <div class="neural-arch-sub">${c.sub}</div>
        </div>
        <ul class="neural-stage-list">
          ${c.items
            .map(
              ([stage, text]) =>
                `<li><span class="stage-dot">${stage}</span><span>${text}</span></li>`
            )
            .join("")}
        </ul>
      </div>
    `
    )
    .join("");
}

function initLightbox() {
  const modal = document.getElementById("lightbox");
  const modalImg = document.getElementById("lightbox-img");
  const closeBtn = document.getElementById("lightbox-close");
  const carouselEl = document.getElementById("hero-carousel");

  document.querySelectorAll(".zoom-trigger").forEach((img) => {
    img.addEventListener("click", () => {
      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modal.classList.add("open");
      heroPaused = true;
      if (carouselEl) carouselEl.classList.add("paused");
    });
  });

  const closeModal = () => {
    modal.classList.remove("open");
    heroPaused = false;
    if (carouselEl) carouselEl.classList.remove("paused");
  };
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

async function initApp() {
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  document.querySelectorAll("[data-s1-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeS1Slide = Number(btn.getAttribute("data-s1-tab"));
      document
        .querySelectorAll("[data-s1-tab]")
        .forEach((b, i) => b.classList.toggle("active", i === activeS1Slide));
      document.getElementById("s1-gallery-img").src = S1_IMAGES[activeS1Slide];
    });
  });

  document.querySelectorAll("[data-s4-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeS4Slide = Number(btn.getAttribute("data-s4-tab"));
      document
        .querySelectorAll("[data-s4-tab]")
        .forEach((b, i) => b.classList.toggle("active", i === activeS4Slide));
      document.getElementById("s4-gallery-img").src = S4_IMAGES[activeS4Slide];
    });
  });

  applyLanguage("en");
  initHeroCarousel();
  initLightbox();

  try {
    const resp = await fetch("./data/live-telemetry.json");
    const data = await resp.json();
    canvasCtrl = new DispatchCanvasController(data, currentLang);
    canvasCtrl.renderStage2();
    canvasCtrl.renderStage3();

    document.querySelectorAll("[data-s2-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll("[data-s2-mode]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        canvasCtrl.s2Mode = btn.getAttribute("data-s2-mode");
        canvasCtrl.renderStage2();
      });
    });

    document.querySelectorAll("[data-s3-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll("[data-s3-plan]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        canvasCtrl.s3Plan = btn.getAttribute("data-s3-plan");
        canvasCtrl.renderStage3();
      });
    });

    document.querySelectorAll("[data-s3-zoom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll("[data-s3-zoom]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        canvasCtrl.s3Zoom = btn.getAttribute("data-s3-zoom");
        canvasCtrl.renderStage3();
      });
    });

    window.addEventListener("resize", () => {
      canvasCtrl.renderStage2();
      canvasCtrl.renderStage3();
    });
  } catch (err) {
    console.error("Failed to load telemetry JSON:", err);
  }
}

initApp();
