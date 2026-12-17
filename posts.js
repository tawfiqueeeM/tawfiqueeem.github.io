(() => {
  const section = document.querySelector('#posts');
  const track = section.querySelector('.slides');
  const slides = Array.from(track.children);
  const auto = section.querySelector('.auto');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let playing = !motion.matches;
  let visible = false;
  let timer;

  function schedule() {
    clearInterval(timer);
    auto.textContent = playing ? 'Pause' : 'Play';
    auto.setAttribute('aria-label', auto.textContent + ' slideshow');
    track.setAttribute('aria-live', playing ? 'off' : 'polite');
    if (playing && visible && !document.hidden && !track.matches(':hover')) {
      timer = setInterval(() => show(1), 8000);
    }
  }

  function show(step) {
    index = (index + step + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('current', i === index);
      slide.setAttribute('aria-hidden', String(i !== index));
    });
    section.querySelector('.position').textContent = (index + 1) + ' / ' + slides.length;
  }

  function manual(step) {
    playing = false;
    schedule();
    show(step);
  }

  section.querySelector('.prev').onclick = () => manual(-1);
  section.querySelector('.next').onclick = () => manual(1);
  auto.onclick = () => { playing = !playing; schedule(); };
  section.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const focusLink = track.contains(document.activeElement);
    manual(event.key === 'ArrowRight' ? 1 : -1);
    if (focusLink) slides[index].querySelector('a').focus({preventScroll:true});
  });
  track.addEventListener('focusin', () => { playing = false; schedule(); });
  track.addEventListener('mouseenter', () => clearInterval(timer));
  track.addEventListener('mouseleave', schedule);
  let start;
  track.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
    clearInterval(timer);
  }, {passive:true});
  track.addEventListener('touchend', e => {
    const end = e.changedTouches[0];
    const dx = start ? end.clientX - start.clientX : 0;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      if (e.cancelable) e.preventDefault();
      manual(dx < 0 ? 1 : -1);
    } else schedule();
    start = null;
  });
  track.addEventListener('touchcancel', schedule);
  motion.addEventListener('change', () => { playing = !motion.matches; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(track);

  show(0);
  track.classList.add('ready');
  section.querySelector('.post-controls').hidden = false;
  schedule();
})();