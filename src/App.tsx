import { Route, Routes } from 'react-router-dom';
import ShellLayout from './components/ShellLayout';
import LandingPage from './pages/LandingPage';
import InfoStaticPage from './pages/InfoStaticPage';
import LibroReclamacionesPage from './pages/LibroReclamacionesPage';
import {
  CookiesPolicyPage,
  LegalNoticePage,
  PrivacyPolicyPage,
  TermsAndConditionsPage,
} from './pages/TranslatedLegalPages';
import { ROUTES } from './routes/paths';

export default function App() {
  return (
    <Routes>
      <Route element={<ShellLayout />}>
        <Route path={ROUTES.home} element={<LandingPage />} />
        <Route path={ROUTES.nosotros} element={<InfoStaticPage page="nosotros" />} />
        <Route path={ROUTES.contacto} element={<InfoStaticPage page="contacto" />} />
        <Route path={ROUTES.cotizaciones} element={<InfoStaticPage page="cotizaciones" />} />
        <Route path={ROUTES.catalogo} element={<InfoStaticPage page="catalogo" />} />
        <Route path={ROUTES.suministros} element={<InfoStaticPage page="suministros" />} />
        <Route path={ROUTES.seguridad} element={<InfoStaticPage page="seguridad" />} />
        <Route path={ROUTES.herramientas} element={<InfoStaticPage page="herramientas" />} />
        <Route path={ROUTES.envios} element={<InfoStaticPage page="envios" />} />
        <Route path={ROUTES.devoluciones} element={<InfoStaticPage page="devoluciones" />} />
        <Route path={ROUTES.avisoLegal} element={<LegalNoticePage />} />
        <Route path={ROUTES.politicaPrivacidad} element={<PrivacyPolicyPage />} />
        <Route path={ROUTES.politicaCookies} element={<CookiesPolicyPage />} />
        <Route path={ROUTES.terminos} element={<TermsAndConditionsPage />} />
        <Route path={ROUTES.libroReclamaciones} element={<LibroReclamacionesPage />} />
      </Route>
    </Routes>
  );
}
