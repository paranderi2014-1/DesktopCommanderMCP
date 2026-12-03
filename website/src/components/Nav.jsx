import { useEffect, useState } from 'react';
import { Mark } from './Icons.jsx';
import { NAV_LINKS } from '../data/content.js';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="shell nav__inner">
        <a className="nav__brand" href="#top" aria-label="Desktop Commander, inicio">
          <Mark size={30} />
          <span className="nav__wordmark">
            Desktop <em>Commander</em>
          </span>
        </a>

        <nav className="nav__links" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="btn btn--ghost btn--sm nav__github" href="https://github.com/wonderwhy-er/DesktopCommanderMCP">
            GitHub
          </a>
          <a className="btn btn--gold btn--sm" href="#empezar">
            Instalar
          </a>
          <button
            type="button"
            className="nav__burger"
            aria-label="Abrir menú"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <div className="nav__drawer">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="https://github.com/wonderwhy-er/DesktopCommanderMCP" onClick={() => setOpen(false)}>
            GitHub
          </a>
        </div>
      )}
    </header>
  );
}
