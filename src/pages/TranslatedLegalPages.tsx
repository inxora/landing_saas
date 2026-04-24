import LegalDocumentPage from '../components/LegalDocumentPage';
import { useI18nCopy } from '../context/I18nContext';
import { cookiesPolicyTranslations } from '../content/cookiesPolicyTranslations';
import { legalNoticeTranslations } from '../content/legalNoticeTranslations';
import { privacyPolicyTranslations } from '../content/privacyPolicyTranslations';
import { termsAndConditionsTranslations } from '../content/termsAndConditionsTranslations';
import type { SaasLang } from '../types/lang';

function pickBlock<T extends Record<string, { title: string; content: string }>>(tr: T, lang: SaasLang) {
  const block = tr[lang as keyof T] ?? tr.es;
  return block as { title: string; content: string };
}

export function LegalNoticePage() {
  const { lang } = useI18nCopy();
  const { title, content } = pickBlock(legalNoticeTranslations, lang);
  return <LegalDocumentPage title={title} html={content} />;
}

export function PrivacyPolicyPage() {
  const { lang } = useI18nCopy();
  const { title, content } = pickBlock(privacyPolicyTranslations, lang);
  return <LegalDocumentPage title={title} html={content} />;
}

export function CookiesPolicyPage() {
  const { lang } = useI18nCopy();
  const { title, content } = pickBlock(cookiesPolicyTranslations, lang);
  return <LegalDocumentPage title={title} html={content} />;
}

export function TermsAndConditionsPage() {
  const { lang } = useI18nCopy();
  const { title, content } = pickBlock(termsAndConditionsTranslations, lang);
  return <LegalDocumentPage title={title} html={content} />;
}
