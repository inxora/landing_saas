import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Desplaza al inicio al cambiar de ruta (contenido secundario). */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
