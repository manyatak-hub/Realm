'use client';

import { useEffect, useState } from 'react';
import { GOOGLE_TAG, startAnalytics } from '../lib/analytics';

// The visitor's answer is kept in their own browser, so the notice is shown once.
const KEY = 'realm-cookies';
const read = () => {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
const write = (answer) => {
  try {
    window.localStorage.setItem(KEY, answer);
  } catch {
    /* private windows may refuse; the notice simply shows again next visit */
  }
};

// Runs fn once the headline has reached a given point of the opening sequence.
function whenHeadline(reached, fn) {
  const headline = document.getElementById('headline');
  if (!headline || reached(headline)) {
    fn();
    return () => {};
  }
  const watcher = new MutationObserver(() => {
    if (reached(headline)) {
      watcher.disconnect();
      fn();
    }
  });
  watcher.observe(headline, { attributes: true, attributeFilter: ['class'] });
  return () => watcher.disconnect();
}

export default function Consent() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GOOGLE_TAG) return undefined;
    const answer = read();
    if (answer === 'no') return undefined;

    // Said yes on an earlier visit: start counting once the opening screen has lifted, so it never competes with it.
    if (answer === 'yes') {
      return whenHeadline((h) => !h.classList.contains('pre'), startAnalytics);
    }

    // First visit: let "Coming Soon" finish building, then slide the notice in.
    let timer = 0;
    const stop = whenHeadline(
      (h) => h.classList.contains('done'),
      () => {
        setMounted(true);
        timer = window.setTimeout(() => setOpen(true), 700);
      }
    );
    return () => {
      stop();
      window.clearTimeout(timer);
    };
  }, []);

  if (!mounted) return null;

  const answer = (yes) => {
    write(yes ? 'yes' : 'no');
    if (yes) startAnalytics();
    setOpen(false);
    window.setTimeout(() => setMounted(false), 600);
  };

  return (
    <aside className={open ? 'ck on' : 'ck'} role="region" aria-label="Cookie notice">
      <div className="ck-t">
        <b>Cookies on this site</b>
        <p>
          We use Google Analytics cookies to understand how the site is used. <span>No advertising cookies.</span>
        </p>
      </div>
      <div className="ck-b">
        <button type="button" className="ck-yes" onClick={() => answer(true)} tabIndex={open ? 0 : -1}>
          Accept
        </button>
        <button type="button" className="ck-no" onClick={() => answer(false)} tabIndex={open ? 0 : -1}>
          Decline
        </button>
      </div>
    </aside>
  );
}
