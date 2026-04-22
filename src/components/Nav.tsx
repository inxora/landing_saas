import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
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

  return (
    <nav ref={navRef} id="top" className="top nav--flow" aria-label={copy.nav.ariaLabelNav}>
      <div className="container nav--flow-surface">
        <a href="#top" className="logo">
          <img src="/assets/inxora-logo.png" alt="INXORA" />
        </a>
        <ul>
          <li>
            <a href="#producto">{copy.nav.product}</a>
          </li>
          <li>
            <a href="#como">{copy.nav.how}</a>
          </li>
          <li>
            <a href="#precios">{copy.nav.pricing}</a>
          </li>
        </ul>
        <div className="cta-wrap">
          <LangSwitch className="flow-lang--desktop" />
          <a href="#" className="btn btn-ghost btn-login">
            {copy.nav.login}
          </a>
          <a href="#cta" className="btn btn-primary btn-demo">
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
              top: headerHeight,
              maxHeight: `min(72vh, calc(100dvh - ${headerHeight}px))`,
            }}
          >
            <div className="nav-mobile-panel-inner">
              <a href="#producto" className="nav-mobile-link" onClick={closeMenu}>
                {copy.nav.product}
              </a>
              <a href="#como" className="nav-mobile-link" onClick={closeMenu}>
                {copy.nav.how}
              </a>
              <a href="#precios" className="nav-mobile-link" onClick={closeMenu}>
                {copy.nav.pricing}
              </a>
              <div className="nav-mobile-lang">
                <LangSwitch />
              </div>
              <a href="#" className="btn btn-ghost nav-mobile-btn nav-mobile-btn--first" onClick={closeMenu}>
                {copy.nav.login}
              </a>
              <a href="#cta" className="btn btn-primary nav-mobile-btn" onClick={closeMenu}>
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
