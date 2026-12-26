/** 首頁的三個互動：切換語言、清單旁浮出作品圖、可以拖著轉的車。 */
const root = document.documentElement;

document.querySelector('[data-lang]')?.addEventListener('click', () => {
  const l = root.dataset.l === 'zh' ? 'en' : 'zh';
  root.dataset.l = l;
  root.lang = l === 'zh' ? 'zh-Hant' : 'en';
  try {
    localStorage.setItem('lang', l);
  } catch {
    /* 私密瀏覽：這次有效就好 */
  }
});

const list = document.querySelector<HTMLElement>('[data-peek]');
const box = document.querySelector<HTMLElement>('[data-peek-box]');
const peek = box?.querySelector('img');
if (list && box && peek && matchMedia('(hover: hover)').matches) {
  list.addEventListener('mousemove', (e) => {
    const row = (e.target as Element).closest<HTMLElement>('[data-img]');
    if (!row) return box.classList.remove('on');
    const src = row.dataset.img!;
    if (peek.getAttribute('src') !== src) peek.src = src;
    const x = Math.min(e.clientX + 26, innerWidth - box.offsetWidth - 12);
    const y = Math.max(76, Math.min(e.clientY - box.offsetHeight / 2, innerHeight - box.offsetHeight - 12));
    box.style.transform = `translate(${x}px, ${y}px)`;
    box.classList.add('on');
  });
  list.addEventListener('mouseleave', () => box.classList.remove('on'));
}

const car = document.querySelector<HTMLCanvasElement>('[data-car]');
if (car) {
  const N = 72;
  const g = car.getContext('2d')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frames: HTMLImageElement[] = [];
  let f = 11;
  let drawn = -1;
  let held = false;
  let drag: [x: number, f: number] | null = null;
  let seen = false;
  let t0 = 0;

  // 72 張共 1.8 MB：快捲到才載，不拖慢第一眼。
  const load = () => {
    if (frames.length) return;
    for (let i = 0; i < N; i++) {
      const im = new Image();
      im.src = `/media/home/car/car${String(i).padStart(2, '0')}.webp`;
      frames.push(im);
    }
  };
  const tick = (t: number) => {
    if (!seen) return;
    const dt = Math.min(50, t - t0);
    t0 = t;
    if (!held && !still) f += dt * 0.0045;
    const n = ((Math.round(f) % N) + N) % N;
    const im = frames[n];
    if (n !== drawn && im?.complete && im.naturalWidth) {
      drawn = n;
      g.clearRect(0, 0, car.width, car.height);
      g.drawImage(im, 0, 0, car.width, car.height);
      car.dataset.f = String(n);
    }
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(
    ([e]) => {
      const was = seen;
      seen = e.isIntersecting;
      if (seen && !was) {
        load();
        requestAnimationFrame(tick);
      }
    },
    { rootMargin: '600px 0px' }
  ).observe(car);

  car.addEventListener('pointerdown', (e) => {
    held = true;
    drag = [e.clientX, f];
    car.setPointerCapture(e.pointerId);
  });
  car.addEventListener('pointermove', (e) => {
    if (drag) f = drag[1] - ((e.clientX - drag[0]) / car.clientWidth) * 60;
  });
  const drop = () => (drag = null);
  car.addEventListener('pointerup', drop);
  car.addEventListener('pointercancel', drop);
}
