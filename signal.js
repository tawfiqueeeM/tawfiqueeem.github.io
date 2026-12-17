const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const slider = document.querySelector('#frequency');
const readout = document.querySelector('output');
const toggle = document.querySelector('#toggle');
const theme = matchMedia('(prefers-color-scheme: dark)');
theme.addEventListener('change', draw);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let running = !reduced.matches, visible = true, phase = 0, last = 0, frame;

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Oslo', hour: '2-digit', minute: '2-digit'
});
function tellTime() {
  document.querySelector('#oslo').textContent = clock.format(new Date());
}
tellTime();
setInterval(tellTime, 10000);

// Each ellipse is a cross-section of the same periodic signal.
function draw() {
  const {sin, cos, PI} = Math;
  const scale = canvas.width / 600;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, 600, 480);
  ctx.translate(300, 240);
  ctx.scale(0.91, 0.84);
  ctx.rotate(-0.45);
  ctx.lineWidth = 1.35;
  ctx.strokeStyle = theme.matches ? '#e9cb8ecc' : '#8a6429cc';
  for (let i = 0; i < 210; i++) {
    const t = 2 * PI * i / 210;
    const angle = slider.valueAsNumber * t + phase;
    const r = 163 + 34 * sin(angle);
    const x = r * cos(t);
    const y = 0.61 * r * sin(t) + 49 * cos(angle);
    ctx.beginPath();
    ctx.ellipse(x, y, 86 + 15 * sin(angle), 34 + 23 * cos(angle), t + 0.75 * sin(angle), 0, 2 * PI);
    ctx.stroke();
  }
}
function tick(now) {
  if (now - last >= 32) {
    phase += Math.min(now - last, 50) * 0.00042;
    last = now;
    draw();
  }
  frame = requestAnimationFrame(tick);
}
function sync() {
  cancelAnimationFrame(frame);
  toggle.textContent = running ? 'Ⅱ' : '▶';
  toggle.setAttribute('aria-label', running ? 'Pause animation' : 'Play animation');
  if (running && visible && !document.hidden) frame = requestAnimationFrame(tick);
}
new ResizeObserver(() => {
  canvas.width = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
  canvas.height = Math.round(canvas.width * 0.8);
  draw();
}).observe(canvas);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  sync();
}).observe(canvas);
document.addEventListener('visibilitychange', sync);
reduced.addEventListener('change', () => { running = !reduced.matches; sync(); });
toggle.onclick = () => { running = !running; sync(); };
slider.oninput = () => {
  readout.value = slider.value + '×';
  draw();
};
document.querySelector('#reset').onclick = () => {
  phase = 0;
  slider.value = 3;
  slider.oninput();
};
sync();

// Highlight the section in view, including the profile's learning panel.
const navigation = [...document.querySelectorAll('.site-nav a')];
const sections = navigation.map(link => document.querySelector(link.hash));
let active;
function updateNav() {
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= innerHeight * .28) current = i;
  });
  if (scrollY < 5) current = 0;
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  if (atEnd) current = 7;
  if (current === 7 && sections[6].getBoundingClientRect().top >= -10 &&
      (location.hash === '#education' || (!atEnd && location.hash !== '#contact'))) current = 6;
  if (current === active) return;
  active = current;
  for (const link of navigation) link.removeAttribute('aria-current');
  navigation[current].setAttribute('aria-current','location');
}
addEventListener('scroll', updateNav, {passive:true});
addEventListener('resize', updateNav);
addEventListener('hashchange', updateNav);
updateNav();
