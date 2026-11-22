import { PolicyPage } from "@/components/PolicyPage";
import { policyMetadata } from "@/lib/site-policies";

export const metadata = policyMetadata("privacy", "vi");
export default function PrivacyPage() { return <PolicyPage kind="privacy" language="vi" />; }
