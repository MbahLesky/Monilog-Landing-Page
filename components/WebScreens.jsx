'use client';

import { useState } from 'react';
import s from '../app/landing.module.css';

const screens = [
  {
    name: 'Dashboard',
    src: '/landing/web-dashboard.jpg',
    alt: 'Moniilog web dashboard with the balance, totals and accounts'
  },
  {
    name: 'Analytics',
    src: '/landing/web-analytics.jpg',
    alt: 'Moniilog web analytics with income, expenses and categories'
  }
];

export default function WebScreens() {
  const [active, setActive] = useState(screens[0]);

  return (
    <div className={s.webScreens}>
      <div role="group" aria-label="Choose a screen" className={s.tabs}>
        {screens.map((screen) => (
          <button
            key={screen.name}
            type="button"
            aria-pressed={screen === active}
            onClick={() => setActive(screen)}
          >
            {screen.name}
          </button>
        ))}
      </div>
      <figure className={s.browser}>
        <div aria-hidden="true" className={s.browserBar}>web.moniilog.com</div>
        <img src={active.src} alt={active.alt} width="1628" height="869" />
      </figure>
    </div>
  );
}
