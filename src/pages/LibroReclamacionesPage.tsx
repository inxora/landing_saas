import LegalDocumentPage from '../components/LegalDocumentPage';
import { useI18nCopy } from '../context/I18nContext';
import { libroReclamacionesTranslation } from '../content/libroReclamaciones';
import type { SaasLang } from '../types/lang';

const LIBRO_FORM_URL = 'https://www.inxora.com/libro-de-reclamaciones';

export default function LibroReclamacionesPage() {
  const { lang, copy } = useI18nCopy();
  const t = libroReclamacionesTranslation[lang as SaasLang] ?? libroReclamacionesTranslation.es;
  const cta = copy.app.openComplaintsBookForm;
  const html = `<p>${t.subtitle}</p><p><a href="${LIBRO_FORM_URL}" target="_blank" rel="noopener noreferrer">${cta}</a></p>`;
  return <LegalDocumentPage title={t.title} html={html} />;
}
