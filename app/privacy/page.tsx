import LegalDocument, { legalMetadata } from '@/components/LegalDocument';

export const metadata = legalMetadata(
  'privacy',
  'What personal information Dart collects, how it is used and shared, and your choices. Dart does not sell your personal information or use advertising or tracking cookies.',
);

export default function PrivacyPage() {
  return <LegalDocument id="privacy" />;
}
