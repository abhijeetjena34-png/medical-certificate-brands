// GetMedicalCertificate brand configuration
// Source: getmedicalcertificate.com (verified via web research Nov 2026)
// Operator: HealthVenture OÜ
//
// ⚠ REFUND CONTRADICTION: The homepage and contact page have implied a
//   "pay only if certificate is issued" approach. However, the official
//   Payments & Refunds Policy (HealthVenture OÜ) explicitly states that
//   payments are NON-REFUNDABLE even when a doctor declines to issue a
//   certificate. Only a verified platform technical fault (no order created,
//   reported within 24 hours) qualifies for a refund.
//   This config uses the POLICY wording, not the homepage implication.
//   See NOTES.md §5 for the full contradiction detail.

import type { BrandConfig } from "@/types/brand";

export const getMedicalCertificateConfig: BrandConfig = {
  id: "getmedicalcertificate",

  // ── Meta ──────────────────────────────────────────────────────────────────
  siteTitle: "GetMedicalCertificate – Online Medical Certificates | Europe & EEA",
  metaDescription:
    "Get a digital medical certificate from a registered European doctor online. Sick leave, fitness, sports fitness and general medical certificates. Covers 40+ countries across Europe and the EEA. From €34.99.",
  officialUrl: "https://www.getmedicalcertificate.com",
  applicationUrl: "https://www.getmedicalcertificate.com",

  // ── Branding ──────────────────────────────────────────────────────────────
  // No official logo asset could be verified. Using typographic wordmark only.
  wordmark: "GetMedical",
  wordmarkSub: "Certificate",
  tagline: "Doctor-issued digital certificates · Europe & EEA",
  heroHeadline: "Medical Certificates Delivered Same Day",
  heroSubheadline:
    "Complete a secure health questionnaire, have a registered European doctor review your case, and receive your signed PDF certificate by email — usually within 30 minutes of approval.",
  heroCta: "Get Your Certificate",
  heroCtaHref: "https://www.getmedicalcertificate.com",
  heroSecondaryCta: "View Certificate Types",
  heroSecondaryCtaHref: "#certificates",

  // ── Theme ─────────────────────────────────────────────────────────────────
  // Colour palette: deep blue / indigo — professional European medical tone.
  // No official hex was verified; clearly noted.
  theme: {
    primaryColor: "bg-blue-700",
    primaryHover: "hover:bg-blue-800",
    primaryText: "text-blue-700",
    primaryBorder: "border-blue-700",
    primaryLight: "bg-blue-50",
    accentColor: "bg-indigo-500",
    accentText: "text-indigo-700",
    accentLight: "bg-indigo-50",
    heroBg: "bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900",
    heroTitleClass: "text-white",
    heroSubClass: "text-blue-100",
    heroSecondaryBtnClass: "border-white/30 text-white/95 hover:border-white/60 hover:bg-white/10",
    heroBadgeClass: "border-blue-300/40 text-blue-100 bg-blue-500/20",
    heroPriceText: "text-sky-200",
    heroPriceMuted: "text-blue-200/80",
    navBg: "bg-white",
    navBorder: "border-slate-100",
    navLinkHover: "hover:text-blue-700",
    footerBg: "bg-slate-900",
    footerText: "text-slate-300",
  },

  // ── Navigation ────────────────────────────────────────────────────────────
  navLinks: [
    { label: "Home", href: "/" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Certificates", href: "#certificates" },
    { label: "Pricing", href: "https://www.getmedicalcertificate.com", external: true },
    { label: "FAQ", href: "#faq" },
  ],

  // ── Trust badge ───────────────────────────────────────────────────────────
  trustBadge: "40+ countries across Europe & the EEA",

  // ── Certificate cards ─────────────────────────────────────────────────────
  // Source: getmedicalcertificate.com – four primary types on homepage
  certificates: [
    {
      id: "sick-leave",
      title: "Sick Leave Certificate",
      description:
        "Official medical documentation for absence from work or school due to illness. Issued by a registered doctor and delivered as a signed PDF to your email.",
      icon: "🏠",
      badge: "Most Requested",
    },
    {
      id: "fitness",
      title: "Fitness Certificate",
      description:
        "General medical clearance for physical activity, gym memberships or health-related employment requirements. Reviewed by a registered doctor.",
      icon: "✅",
    },
    {
      id: "sports-fitness",
      title: "Sports Fitness Certificate",
      description:
        "Medical clearance for sports clubs, competitions or organised training activities requiring proof of fitness to participate.",
      icon: "🏃",
    },
    {
      id: "general-medical",
      title: "General Medical Certificate",
      description:
        "A general-purpose medical note for situations not covered by the other certificate types. Scope and acceptance depend on the requesting organisation.",
      icon: "📄",
    },
  ],

  // ── How it works ──────────────────────────────────────────────────────────
  howItWorks: [
    {
      step: 1,
      title: "Complete the Questionnaire",
      description:
        "Fill in a secure online health questionnaire with your symptoms, medical history and reason for the certificate. The process is straightforward and confidential.",
    },
    {
      step: 2,
      title: "Doctor Reviews Your Case",
      description:
        "A licensed, registered European doctor reviews your submission. If further details are needed they may contact you. The doctor alone decides whether to issue a certificate.",
    },
    {
      step: 3,
      title: "Receive Your PDF",
      description:
        "If approved, your signed digital certificate — containing a unique verification reference and the doctor's registration credentials — is emailed to you, typically within 30 minutes.",
    },
  ],

  // ── Pricing ───────────────────────────────────────────────────────────────
  // Source: getmedicalcertificate.com. Starting price of €34.99 verified.
  pricing: {
    display: "From €34.99",
    note: "Flat-rate pricing from €34.99 per certificate. No subscription or hidden fees. See the official website for current rates. Payment covers the teleconsultation and the doctor's clinical assessment — not a guarantee of issuance.",
  },

  // ── FAQs ──────────────────────────────────────────────────────────────────
  faqs: [
    {
      question: "Which countries does GetMedicalCertificate cover?",
      answer:
        "The service operates across 40+ countries in Europe and the EEA, including Ireland, Germany, France, Poland and many more. See the official website for the full country list.",
    },
    {
      question: "Will the doctor definitely issue a certificate?",
      answer:
        "No. All decisions regarding whether to issue, modify or deny a certificate rest entirely on the independent clinical judgement of the reviewing doctor. Payment covers the teleconsultation, not a guaranteed outcome.",
    },
    {
      question: "How quickly will I receive my certificate?",
      answer:
        "If approved, certificates are typically delivered by email within 30 minutes of a doctor approving the case. Timing may vary depending on demand and the complexity of your case.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "Per the official Payments & Refunds Policy (HealthVenture OÜ), payments are non-refundable, including when a doctor declines to issue a certificate. The only exception is a verified platform technical fault where no order was created, reported within 24 hours. Note: some parts of the website have implied a different policy — always refer to the linked Payments & Refunds Policy for the authoritative terms.",
    },
    {
      question: "Are the certificates legally valid?",
      answer:
        "Certificates are issued by doctors registered with national medical regulators across Europe. Acceptance is determined by the receiving employer, school or organisation, which sets its own rules. GetMedicalCertificate does not guarantee acceptance by any particular organisation.",
    },
    {
      question: "What if I am having a medical emergency?",
      answer:
        "GetMedicalCertificate is not an emergency service. If you are experiencing a medical emergency, call your local emergency number (112 in EU countries) immediately. Do not submit a certificate request in lieu of seeking urgent care.",
    },
  ],

  // ── Legal ─────────────────────────────────────────────────────────────────
  legalNotices: [
    {
      type: "emergency",
      text: "If you are experiencing a medical emergency, call 112 (EU) or your local emergency number immediately. Do not use this service in an emergency.",
    },
    {
      type: "info",
      text: "GetMedicalCertificate is an online teleconsultation service. Doctors provide documentation only and do not replace in-person medical care.",
    },
  ],

  restrictions: [
    "Not suitable for medical emergencies — call 112 or your local emergency number",
    "Payment does not guarantee certificate issuance",
    "Certificates may not be accepted by all employers, schools or organisations",
    "Not a substitute for in-person medical diagnosis or treatment",
    "Not suitable for heavily regulated institutional roles requiring in-network occupational physicians",
  ],

  // ⚠ Refund policy uses the OFFICIAL POLICY wording, not the homepage implication.
  refundPolicy:
    "Per the Payments & Refunds Policy (HealthVenture OÜ): all payments are non-refundable, including when a doctor declines to issue a certificate. The sole exception is a verified platform technical fault where no order was created, reported within 24 hours of payment. Note: homepage messaging has implied a pay-only-if-issued model — this contradicts the written policy. Refer to the linked Payments & Refunds Policy for authoritative terms.",

  legalLinks: [
    {
      label: "Terms & Conditions",
      href: "https://www.getmedicalcertificate.com/terms-and-conditions",
    },
    {
      label: "Privacy Policy",
      href: "https://www.getmedicalcertificate.com/privacy-policy",
    },
    {
      label: "Payments & Refunds Policy",
      href: "https://www.getmedicalcertificate.com/payments-and-refunds",
    },
  ],

  // ── Footer ────────────────────────────────────────────────────────────────
  companyName: "HealthVenture OÜ",
  footerTagline:
    "Connecting patients with registered European doctors for digital medical certificates across Europe and the EEA.",
  footerLinks: [
    { label: "Terms & Conditions", href: "https://www.getmedicalcertificate.com/terms-and-conditions" },
    { label: "Privacy Policy", href: "https://www.getmedicalcertificate.com/privacy-policy" },
    { label: "Payments & Refunds Policy", href: "https://www.getmedicalcertificate.com/payments-and-refunds" },
    { label: "Official Site", href: "https://www.getmedicalcertificate.com" },
  ],
};

