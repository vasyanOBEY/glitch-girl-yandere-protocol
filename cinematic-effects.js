const BLINK_STEPS = [
  { until: 34, frame: '1' },
  { until: 64, frame: '2' },
  { until: 110, frame: '3' },
  { until: 150, frame: '2' },
  { until: 195, frame: '1' }
];

export function createBlink(element, { canPlay, blocked = () => false, firstDelay = 3200 }) {
  let enabled = false;
  let active = false;
  let timer;
  let animation;

  function schedule(delay = 4600 + Math.random() * 4800) {
    timer = setTimeout(() => {
      if (document.hidden || !canPlay() || blocked()) {
        schedule(900);
        return;
      }
      active = true;
      const started = performance.now();
      element.dataset.frame = '1';
      function draw(now) {
        const step = BLINK_STEPS.find(({ until }) => now - started < until);
        if (step && canPlay() && !document.hidden) {
          element.dataset.frame = step.frame;
          animation = requestAnimationFrame(draw);
          return;
        }
        delete element.dataset.frame;
        active = false;
        schedule();
      }
      animation = requestAnimationFrame(draw);
    }, delay);
  }

  return {
    get active() { return active; },
    setEnabled(value) {
      if (enabled === value) return;
      enabled = value;
      clearTimeout(timer);
      cancelAnimationFrame(animation);
      delete element.dataset.frame;
      active = false;
      if (enabled) schedule(firstDelay + Math.random() * 950);
    }
  };
}
