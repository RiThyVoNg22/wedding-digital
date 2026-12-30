'use client';

import { useEffect, useState } from 'react';

export function SwipeHint() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    function hide() {
      if (window.scrollY > 24) setVisible(false);
    }
    window.addEventListener('scroll', hide, { passive: true });
    const timeout = window.setTimeout(() => setVisible(false), 8000);
    return () => {
      window.removeEventListener('scroll', hide);
      window.clearTimeout(timeout);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="swipe-hint">
      <img className="swipe-hand" src="/theme/icons/swipe-hand.svg" alt="" />
      <p className="swipe-hint-km">អូសឡើងលើ</p>
      <p className="swipe-hint-en">SWIPE UP</p>
    </div>
  );
}
