import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { inxoraWhatsAppUrl } from '../constants/whatsapp';
import { useI18nCopy } from '../context/I18nContext';

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function LangSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang, copy } = useI18nCopy();
  return (
    <div
      className={`flow-lang ${className}`.trim()}
      role="group"
      aria-label="Language / Idioma"
    >
      <button
        type="button"
        className={lang === 'es' ? 'is-active' : ''}
        onClick={() => setLang('es')}
        lang="es"
      >
        {copy.app.langShortEs}
      </button>
      <span className="flow-lang-sep" aria-hidden>
        |
      </span>
      <button
        type="button"
        className={lang === 'en' ? 'is-active' : ''}
        onClick={() => setLang('en')}
        lang="en"
      >
        {copy.app.langShortEn}
      </button>
      <span className="flow-lang-sep" aria-hidden>
        |
      </span>
      <button
        type="button"
        className={lang === 'pt' ? 'is-active' : ''}
        onClick={() => setLang('pt')}
        lang="pt-BR"
      >
        {copy.app.langShortPt}
      </button>
    </div>
  );
}

const NAV_HREFS = ['#producto', '#plataforma', '#como', '#resultados', '#precios'] as const;

const Nav: React.FC = () => {
  const { copy } = useI18nCopy();
  const navRef = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(64);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useLayoutEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const update = () => setHeaderHeight(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [menuOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 861px)');
    const onChange = () => {
      if (mq.matches) closeMenu();
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [closeMenu]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen, closeMenu]);

  const navItems = [
    { href: NAV_HREFS[0], label: copy.nav.product },
    { href: NAV_HREFS[1], label: copy.nav.platform },
    { href: NAV_HREFS[2], label: copy.nav.how },
    { href: NAV_HREFS[3], label: copy.nav.results },
    { href: NAV_HREFS[4], label: copy.nav.pricing },
  ];

  return (
    <nav ref={navRef} id="top" className="top nav--flow" aria-label={copy.nav.ariaLabelNav}>
      <div className="container nav--flow-surface">
        <a href="#top" className="logo">
          <img src="/assets/inxora-logo.png" alt="INXORA" />
        </a>
        <ul className="nav-main-links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="nav-link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="cta-wrap">
          <LangSwitch className="flow-lang--desktop" />
          <a href="#" className="btn btn-ghost btn-login">
            {copy.nav.login}
          </a>
          <a
            href={inxoraWhatsAppUrl(copy.whatsapp.demo)}
            className="btn btn-primary btn-demo"
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.nav.cta}
          </a>
          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="primary-mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <>
          <button
            type="button"
            className="nav-mobile-backdrop"
            style={{ top: headerHeight }}
            aria-label={copy.nav.menuClose}
            onClick={closeMenu}
          />
          <div
            id="primary-mobile-menu"
            className="nav-mobile-panel"
            role="dialog"
            aria-modal="true"
            aria-label={copy.nav.ariaLabelNav}
            style={{
              top: headerHeight + 8,
              maxHeight: `min(72vh, calc(100dvh - ${headerHeight}px - 8px - 0.75rem - env(safe-area-inset-bottom, 0px)))`,
            }}
          >
            <div className="nav-mobile-panel-inner">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-mobile-link"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ))}
              <div className="nav-mobile-lang">
                <LangSwitch />
              </div>
              <a href="#" className="btn btn-ghost nav-mobile-btn nav-mobile-btn--first" onClick={closeMenu}>
                {copy.nav.login}
              </a>
              <a
                href={inxoraWhatsAppUrl(copy.whatsapp.demo)}
                className="btn btn-primary nav-mobile-btn"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                {copy.nav.cta}
              </a>
            </div>
          </div>
        </>
      ) : null}
    </nav>
  );
};

export default Nav;
