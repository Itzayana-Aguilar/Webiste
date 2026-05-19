const paintingNames = document.querySelectorAll(".painting-name");

paintingNames.forEach(function (painting) {
  const title = painting.dataset.title;
  const artist = painting.dataset.artist;
  const image = painting.dataset.image;

  tippy(painting, {
    content: `
      <div class="painting-tooltip">
        <img src="${image}" alt="${title}">
        <div class="painting-tooltip-content">
          <h3 class="painting-tooltip-title">${title}</h3>
          <p class="painting-tooltip-artist">${artist}</p>
        </div>
      </div>
    `,
    allowHTML: true,
    interactive: true,
    placement: "auto",
    animation: "shift-away",
    theme: "nihonga",
    maxWidth: "none",
    delay: [100, 80],
    duration: [250, 180]
  });
});