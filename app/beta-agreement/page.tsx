import LegalDocument, { legalMetadata } from '@/components/LegalDocument';

export const metadata = legalMetadata(
  'beta',
  'The Dart Beta Test Agreement: the free beta Trip Pass code, how it works, beta software, feedback, and ending the beta.',
);

export default function BetaAgreementPage() {
  return <LegalDocument id="beta" />;
}
