
import { Scale } from "lucide-react";

import LegalPageLayout from
  "../components/legal/LegalPageLayout";

import { termsAndConditions } from
  "../data/termsAndConditions";

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      document={termsAndConditions}
      icon={Scale}
    />
  );
}
