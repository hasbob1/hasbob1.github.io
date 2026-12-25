export function initCursor(): void {
  const dot = document.querySelector<HTMLElement>('.cursor');
  const ring = document.querySelector<HTMLElement>('.cursor-ring');
  // Mouse users only: touch devices keep their normal behaviour.
  if (!dot || !ring || !matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
  document.documentElement.classList.add('has-cursor');
  let x = 0, y = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; });
  const frame = () => {
    rx += (x - rx) * 0.12; ry += (y - ry) * 0.12;
    Object.assign(dot.style, { left: `${x}px`, top: `${y}px` });
    Object.assign(ring.style, { left: `${rx}px`, top: `${ry}px` });
    requestAnimationFrame(frame);
  };
  frame();
  const resize = (a: number, b: number) => {
    dot.style.width = dot.style.height = `${a}px`;
    ring.style.width = ring.style.height = `${b}px`;
  };
  document.querySelectorAll('a, button, .service-card').forEach((el) => {
    el.addEventListener('mouseenter', () => resize(20, 60));
    el.addEventListener('mouseleave', () => resize(12, 40));
  });
}
