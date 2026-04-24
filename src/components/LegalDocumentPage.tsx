import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useI18nCopy } from '../context/I18nContext';
import { ROUTES } from '../routes/paths';
import Footer from './Footer';

export type LegalDocumentPageProps = {
  title: string;
  html: string;
};

export default function LegalDocumentPage({ title, html }: LegalDocumentPageProps) {
  const { copy } = useI18nCopy();

  useEffect(() => {
    document.title = `${title} | INXORA`;
    return () => {
      document.title = copy.doc.title;
    };
  }, [title, copy.doc.title]);

  return (
    <main id="contenido-principal" tabIndex={-1} className="bg-white">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 pt-[5.5rem] sm:pt-24 pb-10 sm:pb-14">
        <Link
          to={ROUTES.home}
          className="inline-flex items-center rounded-lg bg-[#171D4C] px-4 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#252d6e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171D4C]"
        >
          {copy.app.backToHome}
        </Link>
        <h1 className="mt-6 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171D4C]">
          {title}
        </h1>
        <div className="legal-doc-prose mt-5" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
      <Footer />
    </main>
  );
}
