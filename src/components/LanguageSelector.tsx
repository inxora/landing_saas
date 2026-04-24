import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useI18nCopy } from '../context/I18nContext';
import { SAAS_LANG_OPTIONS } from '../i18n/langOptions';
import type { SaasLang } from '../types/lang';

type Props = {
  /** Solo barra desktop (≥861px); alivia el pill del header */
  placement?: 'desktop' | 'mobile';
};

const LanguageSelector: React.FC<Props> = ({ placement = 'desktop' }) => {
  const { lang, setLang, copy } = useI18nCopy();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((o) => !o), []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open, close]);

  const current = SAAS_LANG_OPTIONS.find((o) => o.value === lang);

  const select = (value: SaasLang) => {
    setLang(value);
    close();
  };

  const rootClass =
    placement === 'desktop'
      ? 'lang-select lang-select--desktop-only'
      : 'lang-select lang-select--mobile-panel';

  return (
    <div className={rootClass} ref={rootRef}>
      <button
        type="button"
        className="lang-select-trigger"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={copy.app.langAria}
      >
        <span className="lang-select-globe" aria-hidden>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
          </svg>
        </span>
        <span className="lang-select-code">{current?.code ?? 'ES'}</span>
      </button>
      {open ? (
        <ul className="lang-select-menu" role="listbox">
          {SAAS_LANG_OPTIONS.map((opt) => (
            <li key={opt.value} role="none">
              <button
                type="button"
                className={`lang-select-option${lang === opt.value ? ' is-active' : ''}`}
                onClick={() => select(opt.value)}
                role="option"
                aria-selected={lang === opt.value}
              >
                <span className="lang-select-option-code">{opt.code}</span>
                <span className="lang-select-option-label">{opt.label}</span>
                {lang === opt.value ? (
                  <span className="lang-select-check" aria-hidden>
                    ✓
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default LanguageSelector;
