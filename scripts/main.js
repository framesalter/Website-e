// Show the bar after the header scrolls away and keep its fill in sync with page position.
const header = document.querySelector(".site-header");
const progressBar = document.querySelector(".scroll-progress");
const progressFill = document.querySelector(".scroll-progress-fill");
const menu = document.querySelector(".site-menu");
const hero = document.querySelector(".hero");
const exploreLink = document.querySelector(".scroll-link");
const intro = document.querySelector("#essay");

function unlockHero() {
  hero.classList.add("is-unlocking");
}

function exploreEssay() {
  hasScrolledAway = true;
  unlockHero();
  intro.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
}

function updateScrollProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
  const percent = Math.round(progress * 100);

  progressFill.style.width = `${percent}%`;
  progressBar.setAttribute("aria-valuenow", String(percent));
  progressBar.classList.toggle("is-visible", window.scrollY > header.offsetHeight);
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

let hasScrolledAway = false;
let previousScrollY = window.scrollY;

function updateHeroUnlock() {
  const unlockPoint = Math.max(24, hero.offsetHeight - window.innerHeight * 0.12);
  const currentScrollY = window.scrollY;

  if (currentScrollY >= unlockPoint) {
    hasScrolledAway = true;
    unlockHero();
  } else if (hasScrolledAway && currentScrollY < previousScrollY) {
    hasScrolledAway = false;
    hero.classList.remove("is-unlocking");
  }

  previousScrollY = currentScrollY;
}

window.addEventListener("scroll", updateHeroUnlock, { passive: true });
updateHeroUnlock();

exploreLink.addEventListener("click", (event) => {
  event.preventDefault();
  exploreEssay();
});

hero.addEventListener("click", (event) => {
  if (!event.target.closest("a, button, input, select, textarea, summary")) {
    exploreEssay();
  }
});

menu.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.open = false;
  });
});

document.addEventListener("click", (event) => {
  if (menu.open && !menu.contains(event.target)) {
    menu.open = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});