import type { Metadata } from "next";
import { PrivacyPolicy } from "@/components/sites/donluis/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy | Don Luis Cigars",
  description: "How Don Luis Cigars collects, uses, and protects the information you share through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyPolicy />;
}
