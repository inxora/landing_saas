import type { SaasLang } from '../types/lang';

/** Misma estructura que landingpage_nuevo (language-selector). */
export const SAAS_LANG_OPTIONS: { value: SaasLang; label: string; code: string }[] = [
  { value: 'es', label: 'Español', code: 'ES' },
  { value: 'en', label: 'English', code: 'EN' },
  { value: 'pt', label: 'Português', code: 'PT' },
];
