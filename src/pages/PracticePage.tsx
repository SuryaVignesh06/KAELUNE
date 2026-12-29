import { PracticePreview, Questions } from '../components/HomeSections';
import { Features } from '../components/Features';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function PracticePage() {
  useDocumentMeta('CA CRM — Launching soon from KAELUNE', 'Try a sample practice for Indian chartered accountants. Organize GST, TDS, income tax, audit and MCA work, review documents and track invoices.');
  return (
    <>
      <PracticePreview standalone/>
      <Features product="crm"/>
      <Questions practice/>
    </>
  );
}
