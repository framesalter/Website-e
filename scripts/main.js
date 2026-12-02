// Show the bar after the header scrolls away and keep its fill in sync with page position.
const header = document.querySelector(".site-header");
const progressBar = document.querySelector(".scroll-progress");
const progressFill = document.querySelector(".scroll-progress-fill");
const menu = document.querySelector(".site-menu");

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