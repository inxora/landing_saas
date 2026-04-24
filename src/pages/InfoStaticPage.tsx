import LegalDocumentPage from '../components/LegalDocumentPage';
import { infoPagesEs } from '../content/info-pages-es';

export type InfoPageKey = keyof typeof infoPagesEs;

export default function InfoStaticPage({ page }: { page: InfoPageKey }) {
  const block = infoPagesEs[page];
  return <LegalDocumentPage title={block.title} html={block.html} />;
}
