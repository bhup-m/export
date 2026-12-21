
import { ShieldCheck } from "lucide-react";

import LegalPageLayout from
  "../components/legal/LegalPageLayout";

import { privacyPolicy } from
  "../data/privacyPolicy";

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      document={privacyPolicy}
      icon={ShieldCheck}
    />
  );
}
