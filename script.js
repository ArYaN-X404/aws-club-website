// script.js
// Handles nav scroll-spy + sliding indicator, hero topology parallax & service explorer,
// event filter pill, spotlight/tilt cards, interactive quiz with SVG score ring, and scroll reveals.

const SERVICE_ICONS = {
  ec2: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/></svg>`,
  s3: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`,
  lambda: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  dynamodb: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/><circle cx="7" cy="6" r="1"/><circle cx="7" cy="12" r="1"/><circle cx="7" cy="18" r="1"/></svg>`,
  iam: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  cloudfront: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
};

const prefersReducedMotion = () =>
  Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

const isFinePointer = () =>
  Boolean(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);

document.addEventListener("DOMContentLoaded", () => {
  setupJoinLink();
  setupMobileMenu();
  setupNavbarScroll();
  setupHeroExplorer();
  renderEvents("all");
  setupEventFilters();
  renderResources();
  setupQuiz();
  setupScrollReveals();
  setupSpotlightAndTilt();
});

function setupJoinLink() {
  const link = document.getElementById("joinFormLink");
  if (link && typeof FORM_URL === "string") {
    link.href = FORM_URL;
  }
}

function setupMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (!toggle || !nav) return;

  function setMenuOpen(isOpen) {
    nav.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  }

  toggle.addEventListener("click", () => setMenuOpen(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}

// Reusable sliding pill positioning helper using subpixel-accurate padding-box deltas
function positionSlidingIndicator(container, indicator, target, options = {}) {
  if (!container || !indicator || !target) return;
  const cRect = container.getBoundingClientRect();
  const tRect = target.getBoundingClientRect();
  const insetX = options.insetX || 0;
  const left = tRect.left - cRect.left - container.clientLeft + insetX;
  const top = tRect.top - cRect.top - container.clientTop;
  const width = Math.max(0, tRect.width - insetX * 2);

  if (options.trackY) {
    indicator.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    indicator.style.height = `${tRect.height}px`;
  } else {
    indicator.style.transform = `translate3d(${left}px, 0, 0)`;
  }
  indicator.style.width = `${width}px`;
}

function setupNavbarScroll() {
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("scrollProgress");
  const navContainer = document.getElementById("navLinks");
  const navIndicator = document.getElementById("navIndicator");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = document.querySelectorAll("main section[id]");
  let ticking = false;
  let activeLink = null;

  function moveNavIndicator(link) {
    if (!navContainer || !navIndicator) return;
    const isDesktop = window.innerWidth >= 900;
    if (!isDesktop || !link || link.classList.contains("nav-cta")) {
      navIndicator.classList.remove("is-visible");
      return;
    }
    positionSlidingIndicator(navContainer, navIndicator, link, { insetX: 13 });
    navIndicator.classList.add("is-visible");
  }

  function updateOnScroll() {
    ticking = false;
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 12);
    }

    if (progress) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    let currentId = "home";
    const scrollMarker = window.scrollY + Math.min(260, window.innerHeight * 0.35);
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

    if (atBottom && sections.length > 0) {
      currentId = sections[sections.length - 1].id;
    } else {
      sections.forEach((section) => {
        if (scrollMarker >= section.offsetTop) {
          currentId = section.id;
        }
      });
    }

    let nextActive = null;
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
        nextActive = link;
      } else {
        link.removeAttribute("aria-current");
      }
    });

    activeLink = nextActive;
    moveNavIndicator(activeLink);
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", () => moveNavIndicator(activeLink), { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveNavIndicator(activeLink));
  }
  updateOnScroll();
}

// Interactive service switcher with sliding active pill in the hero topology card
function setupHeroExplorer() {
  const tabs = document.getElementById("heroServiceTabs");
  const indicator = document.getElementById("serviceTabIndicator");
  const preview = document.getElementById("heroServicePreview");
  if (!tabs || !preview || !Array.isArray(RESOURCES_DATA)) return;

  function renderPreview(service, animate = false) {
    const title = service.fullName || `Amazon ${service.name}`;
    preview.classList.remove("swap-in");
    preview.innerHTML = `
      <div class="preview-top">
        <span class="preview-name">${escapeHTML(title)}</span>
        <span class="preview-cat">${escapeHTML(service.category || "AWS")}</span>
      </div>
      <p>${escapeHTML(service.summary)}</p>
      <p class="preview-example">Use case: ${escapeHTML(service.example)}</p>
    `;
    if (animate) {
      void preview.offsetWidth;
      preview.classList.add("swap-in");
    }
  }

  const buttonsHTML = RESOURCES_DATA.map(
    (service, idx) =>
      `<button type="button" role="tab" class="service-tab${idx === 0 ? " active" : ""}" aria-selected="${idx === 0}" data-idx="${idx}">${escapeHTML(service.name)}</button>`
  ).join("");
  tabs.insertAdjacentHTML("beforeend", buttonsHTML);

  const tabButtons = Array.from(tabs.querySelectorAll(".service-tab"));
  let currentTab = tabButtons[0];

  function moveServiceIndicator(target, ready = true) {
    if (!indicator || !target) return;
    tabs.classList.add("has-indicator");
    positionSlidingIndicator(tabs, indicator, target, { trackY: true });
    if (ready) {
      indicator.classList.add("is-ready");
    }
  }

  renderPreview(RESOURCES_DATA[0], false);
  window.requestAnimationFrame(() => moveServiceIndicator(currentTab, true));
  window.addEventListener("resize", () => moveServiceIndicator(currentTab, true), { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveServiceIndicator(currentTab, true));
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn === currentTab) return;
      currentTab = btn;
      const idx = Number(btn.dataset.idx);
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      moveServiceIndicator(btn, true);
      renderPreview(RESOURCES_DATA[idx], true);
    });
  });
}

// Render event/workshop agenda rows with staggered entrances
function renderEvents(filter) {
  const grid = document.getElementById("eventsGrid");
  if (!grid || !Array.isArray(EVENTS_DATA)) return;

  const items = filter === "all"
    ? EVENTS_DATA
    : EVENTS_DATA.filter((item) => item.type === filter);

  if (items.length === 0) {
    grid.innerHTML = `<div class="agenda-row"><p class="section-desc">No items match this filter.</p></div>`;
    return;
  }

  grid.innerHTML = items
    .map(
      (item, idx) => `
      <article class="agenda-row swap-in" style="animation-delay: ${Math.min(idx * 25, 75)}ms">
        <div class="agenda-tags">
          <span class="tag tag-${escapeHTML(item.type)}">${escapeHTML(item.typeLabel)}</span>
          <span class="tag tag-sample">Sample</span>
        </div>
        <div class="agenda-main">
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
        </div>
        <div class="agenda-date">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          <span>${escapeHTML(item.date)}</span>
        </div>
      </article>`
    )
    .join("");
}

function setupEventFilters() {
  const bar = document.getElementById("filterBar");
  const indicator = document.getElementById("filterIndicator");
  const buttons = Array.from(document.querySelectorAll(".filter-btn"));
  if (!bar || buttons.length === 0) return;

  let activeBtn = buttons.find((b) => b.classList.contains("active")) || buttons[0];

  function moveFilterIndicator(target) {
    if (!indicator || !target) return;
    bar.classList.add("has-indicator");
    positionSlidingIndicator(bar, indicator, target);
    indicator.classList.add("is-ready");
  }

  window.requestAnimationFrame(() => moveFilterIndicator(activeBtn));
  window.addEventListener("resize", () => moveFilterIndicator(activeBtn), { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveFilterIndicator(activeBtn));
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button === activeBtn) return;
      activeBtn = button;
      const selected = button.dataset.filter || "all";
      buttons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      moveFilterIndicator(button);
      renderEvents(selected);
    });
  });
}

// Render 6 AWS learning resource cards with spotlight and subtle desktop tilt
function renderResources() {
  const grid = document.getElementById("resourcesGrid");
  if (!grid || !Array.isArray(RESOURCES_DATA)) return;

  grid.innerHTML = RESOURCES_DATA.map(
    (service, idx) => `
    <article class="resource-card spotlight-card tilt-card reveal" style="transition-delay: ${Math.min(idx * 40, 200)}ms">
      <div class="resource-head">
        <div class="resource-icon">${SERVICE_ICONS[service.id] || ""}</div>
        <span class="resource-cat">${escapeHTML(service.category || "AWS")}</span>
      </div>
      <h3>${escapeHTML(service.name)}</h3>
      <p class="resource-summary">${escapeHTML(service.summary)}</p>
      <p class="resource-example"><strong>Example:</strong> ${escapeHTML(service.example)}</p>
      <a class="resource-link" href="${escapeHTML(service.url)}" target="_blank" rel="noopener noreferrer">
        Official docs
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="7" y1="17" x2="17" y2="7"></line>
          <polyline points="7 7 17 7 17 17"></polyline>
        </svg>
      </a>
    </article>`
  ).join("");
}

// Interactive 5-question quiz with glowing progress bar, 1-4 shortcuts, and SVG score ring
function setupQuiz() {
  const box = document.getElementById("quizBox");
  if (!box || !Array.isArray(QUIZ_DATA) || QUIZ_DATA.length === 0) return;

  let currentIndex = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    const q = QUIZ_DATA[currentIndex];
    const progress = ((currentIndex + 1) / QUIZ_DATA.length) * 100;

    box.innerHTML = `
      <div class="quiz-top">
        <span>Question ${currentIndex + 1} of ${QUIZ_DATA.length}</span>
        <span id="quizScore">Score: ${score}</span>
      </div>
      <div class="quiz-progress" aria-hidden="true">
        <div class="quiz-progress-bar" style="width: ${progress}%"></div>
      </div>
      <p class="quiz-question swap-in">${escapeHTML(q.question)}</p>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, idx) =>
              `<button type="button" class="quiz-option swap-in" style="animation-delay: ${idx * 35}ms" data-index="${idx}">
                <span class="opt-key" aria-hidden="true">${idx + 1}</span>
                <span>${escapeHTML(opt)}</span>
              </button>`
          )
          .join("")}
      </div>
      <div id="quizFeedbackArea"></div>
    `;

    answered = false;
    box.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => handleAnswer(Number(btn.dataset.index)));
    });
  }

  function handleAnswer(selectedIndex) {
    if (answered) return;
    answered = true;

    const q = QUIZ_DATA[currentIndex];
    const isCorrect = selectedIndex === q.answer;
    if (isCorrect) score += 1;

    const scoreEl = document.getElementById("quizScore");
    if (scoreEl) {
      scoreEl.textContent = `Score: ${score}`;
      if (isCorrect) {
        scoreEl.classList.remove("score-pop");
        void scoreEl.offsetWidth;
        scoreEl.classList.add("score-pop");
      }
    }

    box.querySelectorAll(".quiz-option").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) {
        btn.classList.add("correct");
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("wrong");
      }
    });

    const isLast = currentIndex === QUIZ_DATA.length - 1;
    const feedbackArea = document.getElementById("quizFeedbackArea");
    if (feedbackArea) {
      feedbackArea.innerHTML = `
        <div class="quiz-feedback swap-in" role="status">
          <strong>${isCorrect ? "Correct." : "Not quite."}</strong> ${escapeHTML(q.explanation)}
        </div>
        <div class="quiz-actions">
          <button type="button" class="btn btn-primary btn-sheen" id="quizNextBtn">
            ${isLast ? "See Final Score" : "Next Question"}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      `;

      const nextBtn = document.getElementById("quizNextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (isLast) renderResult();
          else {
            currentIndex += 1;
            renderQuestion();
          }
        });
        nextBtn.focus();
      }
    }
  }

  function renderResult() {
    const total = QUIZ_DATA.length;
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const targetOffset = circumference * (1 - score / total);
    const startOffset = prefersReducedMotion() ? targetOffset : circumference;

    let message = "Good start. Check the resources above and try again.";
    if (score === total) message = "Perfect score. You know the core AWS services well.";
    else if (score >= 3) message = "Nice job. Review the explanations and try again anytime.";

    box.innerHTML = `
      <div class="quiz-result swap-in">
        <p class="eyebrow">Quiz Complete</p>
        <div class="score-ring-wrap" role="img" aria-label="Score ${score} out of ${total}">
          <svg class="score-ring" viewBox="0 0 148 148" aria-hidden="true">
            <defs>
              <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FFB84D" />
                <stop offset="100%" stop-color="#FF9900" />
              </linearGradient>
            </defs>
            <circle class="score-ring-track" cx="74" cy="74" r="${radius}"></circle>
            <circle
              class="score-ring-fill"
              id="scoreRingFill"
              cx="74"
              cy="74"
              r="${radius}"
              stroke-dasharray="${circumference.toFixed(2)}"
              stroke-dashoffset="${startOffset.toFixed(2)}"
            ></circle>
          </svg>
          <div class="score-ring-value" aria-hidden="true">
            <span class="score-ring-num">${score}</span>
            <span class="score-ring-den">of ${total}</span>
          </div>
        </div>
        <p>${escapeHTML(message)}</p>
        <button type="button" class="btn btn-primary btn-sheen" id="quizRestartBtn">Restart Quiz</button>
      </div>
    `;

    const ringFill = document.getElementById("scoreRingFill");
    if (ringFill && !prefersReducedMotion()) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          ringFill.style.strokeDashoffset = targetOffset.toFixed(2);
        });
      });
    }

    const restartBtn = document.getElementById("quizRestartBtn");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        currentIndex = 0;
        score = 0;
        renderQuestion();
      });
      restartBtn.focus();
    }
  }

  // Optional 1-4 keyboard shortcuts when viewing the quiz
  document.addEventListener("keydown", (event) => {
    if (answered || !["1", "2", "3", "4"].includes(event.key)) return;
    if (event.target && ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)) return;
    const quizSection = document.getElementById("quiz");
    if (!quizSection) return;
    const rect = quizSection.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > 120;
    if (inView) {
      handleAnswer(Number(event.key) - 1);
    }
  });

  renderQuestion();
}

// One-time scroll reveals + animated Join Us timeline rail
function setupScrollReveals() {
  const stepsTrack = document.getElementById("stepsTrack");
  if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
    if (stepsTrack) stepsTrack.classList.add("is-animated");
    return;
  }

  document.documentElement.classList.add("js-anim");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.id === "stepsTrack") {
            entry.target.classList.add("is-animated");
          }
          // Strip stagger delay after entrance so hover transitions stay instant
          if (entry.target.classList.contains("resource-card")) {
            window.setTimeout(() => {
              entry.target.style.transitionDelay = "";
            }, 480);
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px 30px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  if (stepsTrack) observer.observe(stepsTrack);
}

// Cursor spotlight glow + subtle 3D parallax tilt (desktop fine pointers, non-reduced-motion only)
function setupSpotlightAndTilt() {
  if (prefersReducedMotion() || !isFinePointer()) return;

  const cards = document.querySelectorAll(".spotlight-card");
  cards.forEach((card) => {
    const canTilt = card.classList.contains("tilt-card") || card.id === "heroStackCard";
    const maxDeg = card.id === "heroStackCard" ? 2.4 : 3;
    let rafId = null;
    let latestEvent = null;

    function updateCard() {
      rafId = null;
      if (!latestEvent) return;
      const rect = card.getBoundingClientRect();
      const x = latestEvent.clientX - rect.left;
      const y = latestEvent.clientY - rect.top;

      card.style.setProperty("--mx", `${x.toFixed(1)}px`);
      card.style.setProperty("--my", `${y.toFixed(1)}px`);
      card.style.setProperty("--spot-alpha", "1");

      if (canTilt && rect.width > 0 && rect.height > 0) {
        const px = (x / rect.width) - 0.5;
        const py = (y / rect.height) - 0.5;
        const rx = (-py * maxDeg * 2).toFixed(2);
        const ry = (px * maxDeg * 2).toFixed(2);
        card.style.transform = `perspective(960px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -2px, 0)`;
      }
    }

    card.addEventListener("pointermove", (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      latestEvent = event;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateCard);
      }
    }, { passive: true });

    card.addEventListener("pointerleave", () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      card.style.setProperty("--spot-alpha", "0");
      if (canTilt) {
        card.style.transform = "";
      }
    });
  });
}

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
