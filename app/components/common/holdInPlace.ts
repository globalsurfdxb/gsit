// Accordions: opening a row closes the one that was open. If that one sits above, the page content shifts up
// and the clicked row can slide out of view. Call this on click to keep the clicked element where it was
// until the open/close animation finishes.
export function holdInPlace(el: HTMLElement, ms = 450) {
  const startTop = el.getBoundingClientRect().top;
  const end = performance.now() + ms;
  const step = () => {
    const delta = el.getBoundingClientRect().top - startTop;
    if (Math.abs(delta) > 0.5) window.scrollBy(0, delta);
    if (performance.now() < end) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
