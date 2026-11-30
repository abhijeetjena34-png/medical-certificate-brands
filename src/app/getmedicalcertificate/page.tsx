// GetMedicalCertificate homepage route — /getmedicalcertificate
// Renders BrandHomepage using ONLY the getMedicalCertificateConfig.
// Zero imports from drcertificate config.

import type { Metadata } from "next";
import { BrandHomepage } from "@/components/BrandHomepage";
import { getMedicalCertificateConfig } from "@/config/getmedicalcertificate";

export const metadata: Metadata = {
  title: getMedicalCertificateConfig.siteTitle,
  description: getMedicalCertificateConfig.metaDescription,
};

export default function GetMedicalCertificatePage() {
  return <BrandHomepage config={getMedicalCertificateConfig} />;
}

