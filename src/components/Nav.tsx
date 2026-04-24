import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { Link } from 'react-router-dom';
import { inxoraWhatsAppUrl } from '../constants/whatsapp';
import { useI18nCopy } from '../context/I18nContext';
import LanguageSelector from './LanguageSelector';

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

/** Orden = orden en la página; `id` en cada `<section>` (mismo criterio que landingpage_nuevo / scroll spy). */
const NAV_SCROLL_SECTION_IDS = ['producto', 'plataforma', 'como', 'precios'] as const;

const NAV_LINKS = [
  { to: '/#producto', sectionId: 'producto' },
  { to: '/#plataforma', sectionId: 'plataforma' },
  { to: '/#como', sectionId: 'como' },
  { to: '/#precios', sectionId: 'precios' },
] as const;

const Nav: React.FC = () => {
  const { copy } = useI18nCopy();
  const navRef = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(64);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const updateScrollState = useCallback(() => {
    if (typeof window === 'undefined') return;
    setScrolled(window.scrollY > 20);
    const headerEl = navRef.current;
    const headerH = headerEl?.offsetHeight ?? 96;
    const triggerY = window.scrollY + headerH + 24;
    let active: string | null = null;
    for (const id of NAV_SCROLL_SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (triggerY >= top) active = id;
    }
    setActiveSectionId(active);
  }, []);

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

  useEffect(() => {
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  useEffect(() => {
    updateScrollState();
  }, [menuOpen, headerHeight, updateScrollState]);

  const navItems = [
    { ...NAV_LINKS[0], label: copy.nav.product },
    { ...NAV_LINKS[1], label: copy.nav.platform },
    { ...NAV_LINKS[2], label: copy.nav.how },
    { ...NAV_LINKS[3], label: copy.nav.pricing },
  ] as const;

  return (
    <nav
      ref={navRef}
      id="top"
      className={`top nav--flow${scrolled ? ' nav--scrolled' : ''}`.trim()}
      aria-label={copy.nav.ariaLabelNav}
    >
      <div className="container nav--flow-surface">
        <Link to="/" className="logo">
          <img src="/assets/inxora-logo.png" alt="INXORA" />
        </Link>
        <ul className="nav-main-links">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`nav-link${activeSectionId === item.sectionId ? ' is-active-section' : ''}`.trim()}
                aria-current={activeSectionId === item.sectionId ? 'location' : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="cta-wrap">
          <LanguageSelector placement="desktop" />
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
                <Link
                  key={item.to}
                  to={item.to}
                  className={`nav-mobile-link${activeSectionId === item.sectionId ? ' is-active-section' : ''}`.trim()}
                  aria-current={activeSectionId === item.sectionId ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}
              <div className="nav-mobile-lang">
                <LanguageSelector placement="mobile" />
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
