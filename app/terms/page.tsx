import LegalDocument, { legalMetadata } from '@/components/LegalDocument';

export const metadata = legalMetadata(
  'terms',
  'The terms for using Dart: free planning, Day, Trip and Annual Passes, payment and no refunds, connecting My Disney Experience, alerts, and your responsibilities.',
);

export default function TermsPage() {
  return <LegalDocument id="terms" />;
}
