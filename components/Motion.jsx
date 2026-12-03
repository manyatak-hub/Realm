'use client';

import { useEffect } from 'react';

// Where things sit, as fractions of the window width (they follow the skyline photo).
const GAP_BETWEEN_WORDS = 0.2213; // clear space between "Coming" and "Soon"
const PHONE_CENTRE_OFFSET = 0.0733; // the middle of that gap, measured from the centre of the window
const SKY_UNIT = 1.04 / 2400; // one "skyline unit" as a fraction of the window width

// Timeline, in milliseconds from the moment the page starts playing. The opening screen itself is pure CSS
// (see globals.css); it is held still until <html> gets the class "play".
const HEADLINE_STARTS = 4450;
const HEADLINE_BUILD_TIME = 3450;
const PHONE_LOOP_STARTS = 8150;

export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const stage = document.getElementById('stage');
    const headline = document.getElementById('headline');
    const city = document.getElementById('city');
    const value = document.getElementById('pv');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let alive = true;
    let frame = 0;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(() => alive && fn(), ms));

    /* ---- keep everything on one screen ---- */
    function fit() {
      const w = window.innerWidth;
      const h = window.innerHeight;

      // Phones and upright tablets: brand, phone, then the two words stacked behind a closer crop of the skyline.
      if (h > w * 1.15 || (w < 760 && h > w * 0.95)) {
        root.classList.add('mobile');
        stage.style.transform = '';
        const u = Math.min(0.86 * w, 0.5 * h) / 86; // the words never grow taller than the screen can spare
        root.style.setProperty('--u', `${u.toFixed(3)}px`);
        const room = (h - 46 - 0.225 * w - 42.2 * u - 186) / 660; // 186 = logo, the line above the headline, and breathing space
        stage.style.setProperty('--s', Math.max(0.3, Math.min(1, (w - 40) / 700, room)).toFixed(3));
        stage.style.setProperty('--k', 1);
        return;
      }

      // Everything else: a 1440 x 900 stage scaled to fit, with the phone standing in the gap between the words.
      root.classList.remove('mobile');
      const s = Math.min(w / 1440, (h - 46) / 900);
      const unit = SKY_UNIT * w;
      let top = h / 2 - 23 - 450 * s;
      const q = Math.max(0.8, Math.min(1.12, (GAP_BETWEEN_WORDS * w - 70) / (292 * s)));

      // On tall windows the scene slides down so the phone still stands between the words; the brand stays put.
      const slide = Math.max(0, h - 46 - 464 * unit + 0.3 * 216 * unit - (top + (315 + 333 * q) * s));
      top += slide;
      stage.style.transform = `translate(-50%,-50%) translateY(${slide.toFixed(1)}px) scale(${s})`;
      stage.style.setProperty('--ty', `${(44 - slide / s).toFixed(1)}px`);
      stage.style.setProperty('--gx', `${((PHONE_CENTRE_OFFSET * w) / s).toFixed(1)}px`);
      stage.style.setProperty('--lx', `${((0.029 * w - (w - 1440 * s) / 2) / s).toFixed(1)}px`);
      stage.style.setProperty('--q', q.toFixed(3));

      // On very wide, short windows the words reach higher: tuck the floating cards up so they never touch.
      const roomRight = (h - 46 - 464 * unit - top) / s - 14;
      const roomLeft = (h - 46 - 411 * unit - top) / s - 14;
      const k = Math.min(1, roomRight / (315 + 50 * q), roomLeft / (315 + 116 * q));
      stage.style.setProperty('--k', Math.max(0.7, k).toFixed(3));
    }
    fit();
    window.addEventListener('resize', fit);

    /* ---- the phone's loop: scattered properties -> gathered into Realm -> features pop out ---- */
    function countUp() {
      let start = null;
      cancelAnimationFrame(frame);
      const step = (now) => {
        if (!alive) return;
        if (start === null) start = now;
        const p = Math.min((now - start) / 800, 1);
        value.textContent = Math.round(11 * (1 - Math.pow(1 - p, 3)));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }
    function scattered() {
      stage.classList.add('reset');
      stage.classList.remove('p1');
      value.textContent = '00';
      void stage.offsetWidth; // let the reset land before the properties pop back in
      stage.classList.remove('reset');
      later(gathered, 3200);
    }
    function gathered() {
      stage.classList.add('p1');
      later(countUp, 650);
      later(insight, 2800);
    }
    function insight() {
      stage.classList.add('p2');
      later(() => {
        stage.classList.remove('p2');
        later(scattered, 450);
      }, 4200);
    }

    /* ---- the headline: built from blocks once, then it stays ---- */
    const setHeadline = (state) => {
      headline.classList.remove('pre', 'in', 'done');
      headline.classList.add(state);
    };

    /* ---- the phone and the floating pieces lean gently towards the pointer ---- */
    let waiting = false;
    function onPointerMove(e) {
      if (waiting || root.classList.contains('mobile')) return;
      waiting = true;
      requestAnimationFrame(() => {
        const mx = ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3);
        const my = ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3);
        // Set on the two things that move, not on the whole page, so nothing else has to be restyled.
        stage.style.setProperty('--mx', mx);
        stage.style.setProperty('--my', my);
        city.style.setProperty('--mx', mx);
        waiting = false;
      });
    }

    /* ---- start: wait until the font and the skyline photo are in and the browser has a quiet moment ---- */
    function play() {
      if (!alive) return;
      // Remember when playback began, so a remount (React does one in development) stays in step with the CSS.
      if (!window.__realmStart) {
        window.__realmStart = performance.now();
        root.classList.add('play');
      }
      const at = (fn, ms) => later(fn, Math.max(0, ms - (performance.now() - window.__realmStart)));
      if (reduceMotion) {
        setHeadline('done');
        stage.classList.add('p1', 'p2');
        return;
      }
      value.textContent = '00';
      at(() => {
        setHeadline('in');
        later(() => setHeadline('done'), HEADLINE_BUILD_TIME);
      }, HEADLINE_STARTS);
      at(gathered, PHONE_LOOP_STARTS);
      window.addEventListener('pointermove', onPointerMove);
    }
    const ready = Promise.all([
      document.fonts ? document.fonts.ready : null,
      city.decode ? city.decode().catch(() => {}) : null,
    ]);
    const giveUpWaiting = new Promise((resolve) => setTimeout(resolve, 2000));
    Promise.race([ready, giveUpWaiting]).then(() => {
      const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 60));
      idle(() => requestAnimationFrame(() => requestAnimationFrame(play)), { timeout: 600 });
    });

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', fit);
      window.removeEventListener('pointermove', onPointerMove);
      stage.classList.remove('p1', 'p2', 'reset');
      setHeadline('pre');
    };
  }, []);

  return null;
}
