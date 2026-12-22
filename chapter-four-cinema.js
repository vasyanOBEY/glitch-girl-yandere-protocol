import { createBlink } from './cinematic-effects.js';

export const ENDING_ART = {
  'love-restored': 'assets/library-encounter.jpg',
  'let-me-go': 'assets/chapter-one-window.jpg',
  'perfect-illusion': 'assets/library-encounter.jpg',
  'fatal-error': 'assets/chapter-three-yuno-hands.webp',
  'player-found': 'assets/yuno-menu-portrait.png'
};

// Normalized bounds keep image samples aligned with the source at every crop.
const LIBRARY = { image: '.library-conversation img', canvas: 'chapterFourLibrarySlices',
  zones: [[.644, .403, .078, .035], [.07, .126, .88, .47]] };
const NULL = { image: '.null-figure', canvas: 'chapterFourNullSlices',
  zones: [[.436, .078, .117, .31], [.35, .37, .32, .55], [.15, .13, .71, .72]] };
const FATAL = [[.49, .19, .18, .35], [.35, .26, .21, .29], [.31, .51, .42, .45]];
const PLAYER = [[.235, .22, .53, .305], [.24, .61, .54, .27]];

export function createChapterFourCinema(scene) {
  const closeup = scene.querySelector('#chapterFourCloseup');
  const portrait = closeup.querySelector('img');
  const faceSlices = closeup.querySelector('canvas');
  const library = scene.querySelector(LIBRARY.image);
  const nullFigure = scene.querySelector(NULL.image);
  const canvases = [faceSlices, scene.querySelector('#' + LIBRARY.canvas), scene.querySelector('#' + NULL.canvas)];
  const menu = scene.querySelector('#menuScreen');
  const modal = scene.querySelector('#modalBackdrop');
  let frame;
  let timer;
  const blink = createBlink(closeup.querySelector('.chapter-four-eyes'), {
    canPlay: () => frame?.shot === 'player' && canAnimate(),
    firstDelay: 850
  });

  function canAnimate() {
    return !scene.classList.contains('effects-off') && menu.classList.contains('closed') && modal.hidden && !document.hidden;
  }

  function selectedSurface() {
    if (frame.shot) return [faceSlices, portrait, frame.shot === 'player' ? PLAYER : FATAL, frame.shot];
    if (frame.view === 'null') return [canvases[2], nullFigure, NULL.zones, 'null'];
    if (frame.view === 'library' && ['perfect-illusion', 'fatal-error', 'let-me-go'].includes(frame.ending?.id)) {
      return [canvases[1], library, LIBRARY.zones, frame.ending.id === 'fatal-error' ? 'null' : 'illusion'];
    }
    return [];
  }

  function sync() {
    clearTimeout(timer);
    const active = Boolean(frame && canAnimate());
    blink.setEnabled(active && frame.shot === 'player');
    const [canvas, image, zones, mode] = active ? selectedSurface() : [];
    canvases.forEach(surface => { surface.hidden = surface !== canvas; });
    if (!canvas || typeof canvas.getContext !== 'function') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function paint() {
      if (!canAnimate()) { canvas.hidden = true; return; }
      const strength = frame.intensity;
      const t = performance.now() / 1000;
      if (image.complete && image.naturalWidth) {
        const w = Math.min(840, image.naturalWidth);
        const h = Math.round(w * image.naturalHeight / image.naturalWidth);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        ctx.clearRect(0, 0, w, h);
        const cycle = (Math.sin(t * (mode === 'null' ? 2.4 : 1.7)) + 1) / 2;
        if (strength > 0 && (cycle > .3 || strength > .85)) {
          for (let i = 0; i < (mode === 'fatal' || mode === 'null' ? 22 : 10); i++) {
            const [left, top, width, height] = zones[i % zones.length];
            const wave = (Math.sin(t * 3.1 + i * 3.75) + 1) / 2;
            const spread = (Math.cos(t * 2.2 + i * 5.67) + 1) / 2;
            const pixels = mode === 'fatal' || mode === 'null' ? 6 : 3;
            const x = Math.floor(w * (left + width * wave * .67) / pixels) * pixels;
            const y = Math.floor(h * (top + height * spread * .9) / pixels) * pixels;
            const sw = Math.max(4, w * width * (.10 + .47 * spread));
            const sh = Math.max(2, h * height * (.032 + .20 * wave * strength));
            const offset = (i % 2 ? -1 : 1) * (2 + 24 * strength * wave);
            ctx.globalAlpha = strength * (.2 + .71 * cycle);
            ctx.fillStyle = i % 3 ? '#350014' : '#130c24';
            if (mode === 'fatal' || mode === 'null') ctx.fillRect(x, y, sw, sh);
            ctx.drawImage(image, x, y, sw, sh, x + offset, y + (i % 3 - 1) * pixels, sw, sh);
            ctx.globalAlpha *= .56;
            ctx.fillStyle = i % 2 ? '#e34970' : '#5a91b4';
            ctx.fillRect(x - offset * .38, y + sh * .68, sw * .68, Math.max(1, sh * .30));
          }
        }
        ctx.globalAlpha = 1;
      }
      timer = setTimeout(paint, 135);
    }
    paint();
  }

  return {
    show(next) {
      const oldSurface = frame ? selectedSurface() : [];
      const oldShot = frame?.shot;
      frame = next;
      closeup.hidden = !frame?.shot;
      if (frame?.shot && frame.shot !== oldShot) {
        portrait.src = ENDING_ART[frame.ending.id];
      }
      const nextSurface = frame ? selectedSurface() : [];
      if (oldSurface[0] !== nextSurface[0] || oldSurface[3] !== nextSurface[3] || oldShot !== frame?.shot) sync();
    },
    sync
  };
}
