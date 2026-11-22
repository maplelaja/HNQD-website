import { PolicyPage } from "@/components/PolicyPage";
import { policyMetadata } from "@/lib/site-policies";

export const metadata = policyMetadata("terms", "zh");
export default function TermsPage() { return <PolicyPage kind="terms" language="zh" />; }
