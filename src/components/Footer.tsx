import React from 'react';
import { Link } from 'react-router-dom';
import { useI18nCopy } from '../context/I18nContext';
import { INXORA_GOOGLE_MAPS_PLACE_URL, inxoraGoogleMapsEmbedSrc } from '../constants/googleMaps';
import { ROUTES } from '../routes/paths';

/** Archivo en `public/Libro de Reclamaciones.PNG` (Vite sirve `public/` en la raíz del sitio) */
const LIBRO_RECLAMACIONES_IMG = `/${encodeURIComponent('Libro de Reclamaciones.PNG')}`;

const EMPRESA_HREFS = [ROUTES.nosotros, ROUTES.contacto, '/#como', ROUTES.cotizaciones] as const;
const CATEGORIA_HREFS = [
  ROUTES.catalogo,
  ROUTES.suministros,
  ROUTES.seguridad,
  ROUTES.herramientas,
] as const;
const ENLACE_HREFS = [
  ROUTES.avisoLegal,
  ROUTES.politicaPrivacidad,
  ROUTES.politicaCookies,
  ROUTES.terminos,
  ROUTES.envios,
  ROUTES.devoluciones,
] as const;

function IconLocation({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconPhone({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconMail({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2v-2.5C10 8.57 11.57 7 13.5 7H16v3h-1.5c-.55 0-1 .45-1 1V12h3l-.5 3H14v6.95c5.05-.5 9-4.76 9-9.95z" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69A1.69 1.69 0 0 0 5.2 6.88c0 .93.75 1.68 1.68 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function NavTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-base font-semibold text-[#171D4C] m-0 tracking-tight after:content-[''] after:block after:w-10 after:h-[3px] after:mt-2 after:rounded-sm after:bg-gradient-to-r after:from-[#171D4C] after:to-[#771A53]">
      {children}
    </h2>
  );
}

const Footer: React.FC = () => {
  const { copy, lang } = useI18nCopy();
  const f = copy.footer;
  const y = new Date().getFullYear();

  const mapHl = lang === 'pt' ? 'pt-BR' : lang;
  const mapSrc = inxoraGoogleMapsEmbedSrc(mapHl);

  return (
    <footer className="bg-white border-t border-gray-100">
      {/* Desktop: más ancho y márgenes laterales moderados; móvil/tablet sin cambiar lectura */}
      <div className="w-full max-w-[min(100vw,1520px)] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 2xl:px-16 pt-12 sm:pt-16 pb-6 lg:pt-8 lg:pb-5">
        {/* Fila 1: solo logo (desktop); en móvil sigue siendo lo primero */}
        <div className="mb-6 lg:mb-5">
          <Link to={ROUTES.home} className="inline-block leading-none">
            <img
              src="/assets/inxora-logo.png"
              alt="INXORA"
              className="h-12 w-auto sm:h-14 lg:h-[4.25rem] lg:max-h-[72px] opacity-95"
            />
          </Link>
        </div>

        {/* Fila 2: lg+ rejilla 12 cols — reparte el ancho sin hueco central; móvil: columna + rejilla de enlaces */}
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6 xl:gap-x-8 2xl:gap-x-10 lg:gap-y-0 mb-8 lg:mb-10">
          <div className="flex flex-col gap-4 lg:gap-3 text-left min-w-0 lg:col-span-5">
            <p className="text-sm text-gray-600 leading-relaxed max-w-[22rem] lg:max-w-none m-0">{f.blurb}</p>
            <ul className="m-0 p-0 list-none flex flex-col gap-3 text-sm text-gray-700">
              <li className="flex items-start gap-3">
                <IconPhone className="shrink-0 mt-0.5 text-[#171D4C]" />
                <a href="tel:+51913087207" className="hover:text-[#771A53] transition-colors">
                  {f.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconMail className="shrink-0 mt-0.5 text-[#171D4C]" />
                <a href="mailto:contacto@inxora.com" className="hover:text-[#771A53] transition-colors break-all">
                  {f.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconLocation className="shrink-0 mt-0.5 text-[#171D4C]" />
                <a
                  href={INXORA_GOOGLE_MAPS_PLACE_URL}
                  className="hover:text-[#771A53] transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {f.address}
                </a>
              </li>
            </ul>
            <div className="flex flex-col gap-2 w-full max-w-[360px] lg:max-w-full">
              <iframe
                title={f.mapIframeTitle}
                className="w-full h-40 sm:h-44 lg:h-[9.5rem] border-0 rounded-lg bg-gray-100 shadow-sm"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={INXORA_GOOGLE_MAPS_PLACE_URL}
                className="text-sm font-semibold text-[#171D4C] self-start hover:text-[#771A53] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {f.openInMaps}
              </a>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="https://www.facebook.com/profile.php?id=61577615567230"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-[#171D4C] transition-colors"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconFacebook />
              </a>
              <a
                href="https://www.instagram.com/inxora.global/"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-[#171D4C] transition-colors"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconInstagram />
              </a>
              <a
                href="https://www.linkedin.com/company/inxoraglobal/about/"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-[#171D4C] transition-colors"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconLinkedIn />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-8 sm:gap-10 lg:contents">
            <nav className="min-w-0 flex flex-col gap-3 lg:gap-2.5 lg:col-span-2" aria-label={f.colEmpresa}>
              <NavTitle>{f.colEmpresa}</NavTitle>
              <ul className="m-0 p-0 list-none flex flex-col gap-3 text-sm text-gray-600">
                {f.empresa.map((label, i) => (
                  <li key={label}>
                    <Link to={EMPRESA_HREFS[i]!} className="hover:text-[#771A53] transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="min-w-0 flex flex-col gap-3 lg:gap-2.5 lg:col-span-2" aria-label={f.colCategorias}>
              <NavTitle>{f.colCategorias}</NavTitle>
              <ul className="m-0 p-0 list-none flex flex-col gap-3 text-sm text-gray-600">
                {f.categorias.map((label, i) => (
                  <li key={label}>
                    <Link to={CATEGORIA_HREFS[i]!} className="hover:text-[#771A53] transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="min-w-0 min-[480px]:col-span-2 flex flex-col gap-3 lg:gap-2.5 lg:col-span-3" aria-label={f.colEnlaces}>
              <NavTitle>{f.colEnlaces}</NavTitle>
              <ul className="m-0 p-0 list-none flex flex-col gap-3 text-sm text-gray-600">
                {f.enlaces.map((label, i) => (
                  <li key={label}>
                    <Link to={ENLACE_HREFS[i]!} className="hover:text-[#771A53] transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="pt-3 mt-1 lg:pt-2 lg:mt-0 border-t border-rose-100/90 w-full max-w-[200px]">
                <Link to={ROUTES.libroReclamaciones} className="inline-block leading-none">
                  <img
                    src={LIBRO_RECLAMACIONES_IMG}
                    alt={f.libroAlt}
                    className="block w-full max-w-[200px] h-auto object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </Link>
              </div>
            </nav>
          </div>
        </div>

        <hr className="border-0 border-t border-gray-200 my-0" />

        <div className="pt-4 lg:pt-3 flex flex-col sm:flex-row items-center sm:items-center justify-between gap-2 text-xs text-gray-500">
          <p className="m-0 text-center sm:text-left font-mono">
            © {y} INXORA. {f.rights}
          </p>
          <p className="m-0 text-center sm:text-right">
            {f.developedBy}{' '}
            <span className="text-[#171D4C] font-medium border-b border-[#171D4C] border-dotted">INXORA</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
