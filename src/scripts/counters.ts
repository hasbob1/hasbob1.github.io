function animate(el: HTMLElement, duration = 1800): void {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? '';
  let start: number | undefined;
  const step = (time: number) => {
    start ??= time;
    const p = Math.min((time - start) / duration, 1);
    el.textContent = `${Math.floor((1 - (1 - p) ** 3) * target)}${suffix}`;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function initCounters(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => animate(el));
}
