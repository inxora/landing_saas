import type { MouseEvent } from 'react';
import { Outlet } from 'react-router-dom';
import { useI18nCopy } from '../context/I18nContext';
import Nav from './Nav';
import TweaksPanel from './TweaksPanel';

function focusMainContent(e: MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  const el = document.getElementById('contenido-principal');
  if (!el) return;
  el.scrollIntoView({ block: 'start' });
  el.focus({ preventScroll: true });
}

export default function ShellLayout() {
  const { copy } = useI18nCopy();
  return (
    <>
      <a href="#contenido-principal" className="skip-link" onClick={focusMainContent}>
        {copy.app.skip}
      </a>
      <Nav />
      <Outlet />
      <TweaksPanel />
    </>
  );
}
