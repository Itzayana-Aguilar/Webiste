const page = document.querySelector(".materials");

const scrollItems = [
  ".materials2",
  ".rectangle-parent",
  ".image-7-parent",
  ".pigments-in-nihonga",
  ".rectangle-div",
  ".canvas",
  ".bright-blues-and",
  ".in-nihonga-the",
  ".materials-child3",
  ".technique",
  ".nihonga-uses-a",
  ".there-are-also-container",
  ".kouroku-uses-clear-container",
  ".tarashikomi-involves-applying-container",
  ".materials-child4",
  ".brushes",
  ".brushes-are-typically",
  ".brush-control-is",
  ".image-7-group"
];

const bigTitles = [
  ".materials2",
  ".pigments-paint",
  ".canvas",
  ".technique",
  ".brushes",
  ".discover"
];

const hoverCards = [
  ".rectangle-parent",
  ".image-7-parent",
  ".rectangle-div",
  ".materials-child3",
  ".materials-child4",
  ".image-7-group"
];

document.querySelectorAll(scrollItems.join(",")).forEach((item) => {
  item.classList.add("scroll-item");
});

document.querySelectorAll(bigTitles.join(",")).forEach((item) => {
  item.classList.add("big-title");
});

document.querySelectorAll(hoverCards.join(",")).forEach((item) => {
  item.classList.add("card-hover");
});

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function updatePage() {
  const maxScroll = document.documentElement.scrollWidth - window.innerWidth;
  const progress = maxScroll <= 0 ? 0 : window.scrollX / maxScroll;
  page.style.setProperty("--scroll-progress", `${progress * 100}%`);

  const center = window.scrollX + window.innerWidth / 2;

  document.querySelectorAll(".scroll-item").forEach((item) => {
    const box = item.getBoundingClientRect();
    const itemCenter = window.scrollX + box.left + box.width / 2;
    const distance = Math.abs(center - itemCenter);
    const visibleRange = window.innerWidth * 0.75;

    if (distance < visibleRange) {
      item.classList.add("is-visible");
    } else {
      item.classList.remove("is-visible");
    }
  });

  document.querySelectorAll(".big-title").forEach((title) => {
    const box = title.getBoundingClientRect();
    const itemCenter = window.scrollX + box.left + box.width / 2;
    const distance = center - itemCenter;
    const move = clamp(distance * -0.035, -45, 45);

    title.style.transform = `translateX(${move}px)`;
  });
}

window.addEventListener("scroll", updatePage);
window.addEventListener("resize", updatePage);

window.addEventListener(
  "wheel",
  (event) => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      window.scrollBy({
        left: event.deltaY * 1.25,
        behavior: "auto"
      });
    }
  },
  { passive: false }
);

let isDown = false;
let startX = 0;
let scrollStart = 0;

window.addEventListener("mousedown", (event) => {
  isDown = true;
  startX = event.clientX;
  scrollStart = window.scrollX;
  document.body.classList.add("is-dragging");
});

window.addEventListener("mousemove", (event) => {
  if (!isDown) return;

  const distance = event.clientX - startX;
  window.scrollTo({
    left: scrollStart - distance,
    behavior: "auto"
  });
});

window.addEventListener("mouseup", () => {
  isDown = false;
  document.body.classList.remove("is-dragging");
});

window.addEventListener("mouseleave", () => {
  isDown = false;
  document.body.classList.remove("is-dragging");
});

updatePage();