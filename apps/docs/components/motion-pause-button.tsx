'use client';

import { useState } from 'react';

export function MotionPauseButton() {
  const [paused, setPaused] = useState(false);

  const toggle = () => {
    const next = !paused;
    setPaused(next);
    const el = document.getElementById('motion');
    if (el) {
      if (next) el.setAttribute('data-paused', '');
      else el.removeAttribute('data-paused');
    }
  };

  return (
    <button type="button" className="h-btn h-btn--secondary h-btn--sm" aria-pressed={paused} onClick={toggle}>
      {paused ? 'Resume motion' : 'Pause motion'}
    </button>
  );
}
