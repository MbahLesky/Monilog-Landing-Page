'use client';

import { useEffect, useRef, useState } from 'react';
import s from '../app/landing.module.css';

/** Looping WhatsApp recording. It stays still for people who ask for less motion. */
export default function HeroVideo() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => (reduced.matches ? video.pause() : video.play().catch(() => {}));
    video.muted = true;
    sync();
    reduced.addEventListener('change', sync);
    return () => reduced.removeEventListener('change', sync);
  }, []);

  const toggle = () => (playing ? ref.current.pause() : ref.current.play().catch(() => {}));

  return (
    <div className={s.heroMedia}>
      <div className={s.heroFrame}>
        <video
          ref={ref}
          src="/landing/hero.mp4"
          poster="/landing/poster.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="Recording of a WhatsApp chat with Moniilog. The person writes that they spent 2k on taxi and 5k on food, taps Yes, and Moniilog replies that 2 transactions are saved, with the updated balance."
          className={s.heroVideo}
        />
      </div>
      <div className={s.heroCaption}>
        <span>A real chat with Moniilog, shortened.</span>
        <button type="button" onClick={toggle}>{playing ? 'Pause' : 'Play'}</button>
      </div>
    </div>
  );
}
