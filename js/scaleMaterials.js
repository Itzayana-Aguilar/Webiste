const DESIGN_WIDTH = 8600;
const DESIGN_HEIGHT = 820;

const page = document.querySelector(".materials");
const scrollArea = document.querySelector(".horizontal-scroll");
const spacer = document.querySelector(".scroll-spacer");

const sidebarToggle = document.querySelector("#sidebarToggle");
const sidebarClose = document.querySelector("#sidebarClose");
const sidebarMenu = document.querySelector("#sidebarMenu");
const sidebarOverlay = document.querySelector("#sidebarOverlay");

function scalePage() {
  if (!page || !scrollArea || !spacer) return;

  const viewportHeight = window.innerHeight;
  const scale = viewportHeight / DESIGN_HEIGHT;

  page.style.setProperty("--page-scale", scale);

  scrollArea.style.setProperty(
    "--scaled-width",
    `${DESIGN_WIDTH * scale}px`
  );

  page.style.width = `${DESIGN_WIDTH}px`;
  page.style.height = `${DESIGN_HEIGHT}px`;

  spacer.style.width = `${DESIGN_WIDTH * scale}px`;
}

function openSidebar() {
  sidebarMenu.classList.add("is-open");
  sidebarOverlay.classList.add("is-open");
}

function closeSidebar() {
  sidebarMenu.classList.remove("is-open");
  sidebarOverlay.classList.remove("is-open");
}

if (sidebarToggle && sidebarClose && sidebarMenu && sidebarOverlay) {
  sidebarToggle.addEventListener("click", openSidebar);
  sidebarClose.addEventListener("click", closeSidebar);
  sidebarOverlay.addEventListener("click", closeSidebar);
}

window.addEventListener("resize", scalePage);
window.addEventListener("load", scalePage);

scalePage();