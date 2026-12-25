'use client';

import { useRef } from 'react';
import Icon from './Icon';
import { navItems } from '../lib/landingContent';
import s from '../app/landing.module.css';

export default function SiteHeader() {
  const menu = useRef(null);
  const close = () => {
    menu.current.open = false;
  };

  return (
    <header className={s.header}>
      <div className={s.headerInner}>
        <a href="#top" className={s.brand}>
          <img src="/icons/monilog_icon.png" alt="" width="32" height="32" />
          Moniilog
        </a>
        <nav aria-label="Main" className={s.nav}>
          {navItems.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={s.navLink}>{label}</a>
          ))}
          <a href="#get" className={s.navDownload}>Download</a>
          <details ref={menu} className={s.menu}>
            <summary aria-label="Menu"><Icon name="menu" size={22} /></summary>
            <div>
              {navItems.map(({ id, label }) => (
                <a key={id} href={`#${id}`} onClick={close}>{label}</a>
              ))}
            </div>
          </details>
        </nav>
      </div>
    </header>
  );
}
