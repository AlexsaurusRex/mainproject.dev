// Projects: each card opens its full infographic in a full-screen viewer.
// The viewers are <dialog> elements (index.html), so Esc closes them and
// keyboard focus stays inside while one is open.
document.querySelectorAll('.project-card[data-viewer]').forEach(card => {
  const viewer = document.getElementById(card.dataset.viewer);
  if (!viewer) return;
  const img = viewer.querySelector('.viewer-img');

  // Shown smaller than its full 1200px? Then a tap can zoom in.
  const canZoom = () => img.getBoundingClientRect().width < 1199;

  card.addEventListener('click', () => {
    img.classList.remove('zoomed');
    viewer.showModal();
    viewer.scrollTo(0, 0);                       // always start at the top
    img.classList.toggle('can-zoom', canZoom());
  });

  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());

  // Clicking the dark space around the infographic closes it
  viewer.addEventListener('click', e => {
    if (e.target === viewer) viewer.close();
  });

  // Phones and narrow windows: the infographic is shrunk to fit the screen,
  // so tap it to see it at full size (scroll around), tap again to fit
  img.addEventListener('click', e => {
    if (!img.classList.contains('zoomed') && !canZoom()) return;
    const rect = img.getBoundingClientRect();
    const fx = (e.clientX - rect.left) / rect.width;   // where on the image was tapped (0–1)
    const fy = (e.clientY - rect.top) / rect.height;
    const zooming = img.classList.toggle('zoomed');
    // keep the tapped spot under the finger
    const r = img.getBoundingClientRect();
    viewer.scrollLeft += (r.left + fx * r.width) - e.clientX;
    viewer.scrollTop  += (r.top  + fy * r.height) - e.clientY;
    if (!zooming) viewer.scrollLeft = 0;
  });
});
