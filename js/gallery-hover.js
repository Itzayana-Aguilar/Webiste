document.addEventListener('DOMContentLoaded', function () {
  const previewImg = document.getElementById('main-painting-preview');
  const paintingNames = document.querySelectorAll('.painting-name');
  paintingNames.forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      const imgSrc = el.getAttribute('data-image');
      if (imgSrc && previewImg) {
        previewImg.src = imgSrc;
        previewImg.alt = el.textContent.trim();
      }
    });
   
  });
});
