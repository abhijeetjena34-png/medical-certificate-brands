// DrCertificate homepage route — /drcertificate
// Renders BrandHomepage using ONLY the drCertificateConfig.
// Zero imports from getmedicalcertificate config.

import type { Metadata } from "next";
import { BrandHomepage } from "@/components/BrandHomepage";
import { drCertificateConfig } from "@/config/drcertificate";

export const metadata: Metadata = {
  title: drCertificateConfig.siteTitle,
  description: drCertificateConfig.metaDescription,
};

export default function DrCertificatePage() {
  return <BrandHomepage config={drCertificateConfig} />;
}

