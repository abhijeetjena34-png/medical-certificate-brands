// DrCertificate brand configuration
// Source: drcertificate.com (verified via web research Nov 2026)
// IMPORTANT: All factual claims are drawn from the official website.
// No invented statistics, prices, testimonials or doctor names are used.

import type { BrandConfig } from "@/types/brand";

export const drCertificateConfig: BrandConfig = {
  id: "drcertificate",

  // ── Meta ──────────────────────────────────────────────────────────────────
  siteTitle: "DrCertificate – Online Medical Certificates | Southeast Asia",
  metaDescription:
    "Get a digital medical certificate from a registered doctor online. Sick leave, medical fitness, unfit to fly and general medical certificates for people aged 16+ across 10 Southeast Asian countries.",
  officialUrl: "https://drcertificate.com",
  applicationUrl: "https://drcertificate.com",

  // ── Branding ──────────────────────────────────────────────────────────────
  // No official logo asset could be verified. Using typographic wordmark only.
  wordmark: "DrCertificate",
  tagline: "Doctor-issued digital certificates · 10 SE Asian countries",
  heroHeadline: "Medical Certificates Issued by Real Doctors",
  heroSubheadline:
    "Skip the clinic. Submit a questionnaire online, have an independent registered doctor review your case, and receive your official certificate by email — typically within hours.",
  heroCta: "Get Your Certificate",
  heroCtaHref: "https://drcertificate.com",
  heroSecondaryCta: "See Certificate Types",
  heroSecondaryCtaHref: "#certificates",

  // ── Theme ─────────────────────────────────────────────────────────────────
  // Colour palette: deep teal / ocean blue — visually appropriate for a
  // medical/professional context. No official hex was verified; clearly noted.
  theme: {
    primaryColor: "bg-teal-700",
    primaryHover: "hover:bg-teal-800",
    primaryText: "text-teal-700",
    primaryBorder: "border-teal-700",
    primaryLight: "bg-teal-50",
    accentColor: "bg-cyan-500",
    accentText: "text-cyan-700",
    accentLight: "bg-cyan-50",
    heroBg: "bg-gradient-to-b from-teal-50 via-emerald-50/40 to-white border-b border-teal-100",
    heroTitleClass: "text-slate-900",
    heroSubClass: "text-slate-600",
    heroSecondaryBtnClass: "border-teal-700/30 text-teal-800 bg-white hover:bg-teal-50",
    heroBadgeClass: "border-teal-600/30 text-teal-800 bg-teal-100/80",
    heroPriceText: "text-teal-700",
    heroPriceMuted: "text-slate-500",
    navBg: "bg-white",
    navBorder: "border-slate-100",
    navLinkHover: "hover:text-teal-700",
    footerBg: "bg-slate-900",
    footerText: "text-slate-300",
  },

  // ── Navigation ────────────────────────────────────────────────────────────
  navLinks: [
    { label: "Home", href: "/" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Certificates", href: "#certificates" },
    { label: "Pricing", href: "https://drcertificate.com", external: true },
    { label: "FAQ", href: "#faq" },
  ],

  // ── Trust badge ───────────────────────────────────────────────────────────
  trustBadge: "Available in 10 SE Asian countries · Ages 16+",

  // ── Certificate cards ─────────────────────────────────────────────────────
  // Source: drcertificate.com – four primary certificate types on homepage
  certificates: [
    {
      id: "sick-leave",
      title: "Sick Leave Certificate",
      description:
        "Documents a period of illness for employers, schools or colleges. Typically covers up to 7 days for generic symptoms, subject to doctor evaluation and local policies.",
      icon: "🏠",
      badge: "Most Requested",
    },
    {
      id: "medical-fitness",
      title: "Medical Fitness Certificate",
      description:
        "Issued for job onboarding, university admissions, sports participation or airline and travel purposes. Generally valid for up to 30 days.",
      icon: "✅",
    },
    {
      id: "unfit-to-fly",
      title: "Unfit to Fly Certificate",
      description:
        "Official medical documentation for individuals who cannot undertake air travel due to sudden illness or injury. Useful when submitting to airlines or travel insurers, subject to their own acceptance policies.",
      icon: "✈️",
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
      title: "Submit Your Request",
      description:
        "Complete a secure online medical questionnaire detailing your symptoms or reasons for the certificate. Must be aged 16 or older.",
    },
    {
      step: 2,
      title: "Independent Doctor Review",
      description:
        "An independent, registered medical doctor (MBBS, MD or equivalent) reviews your application. The doctor alone decides whether a certificate can be issued.",
    },
    {
      step: 3,
      title: "Receive Your Certificate",
      description:
        "If approved, your digitally signed certificate is delivered to your email as a PDF — typically within a few hours of submission.",
    },
  ],

  // ── Pricing ───────────────────────────────────────────────────────────────
  // Source: drcertificate.com. Specific verified example prices cited.
  pricing: {
    display: "From SGD 25",
    note: "Pricing depends on country. Examples: SGD 25 (Singapore) · MYR 30 (Malaysia) · PHP 399 (Philippines). See the official website for all countries and current rates. Payments are processed securely via Stripe.",
  },

  // ── FAQs ──────────────────────────────────────────────────────────────────
  faqs: [
    {
      question: "Who is eligible to use DrCertificate?",
      answer:
        "The service is available to individuals aged 16 and older living in one of the 10 supported Southeast Asian countries: Singapore, Malaysia, Philippines, Indonesia, Thailand, Vietnam, Cambodia, Laos, Myanmar and Brunei.",
    },
    {
      question: "Will the doctor definitely issue a certificate?",
      answer:
        "No. An independent registered doctor reviews every application and exercises their own clinical judgement. Payment covers the doctor's time to review your case — it does not guarantee that a certificate will be issued.",
    },
    {
      question: "How long does the process take?",
      answer:
        "If approved, certificates are typically delivered by email within a few hours of submission. Actual timing may vary.",
    },
    {
      question: "Can I use the certificate for insurance or legal purposes?",
      answer:
        "No. Certificates issued through DrCertificate cannot be used for insurance claims, legal purposes (such as court submissions or medico-legal cases), or for submission in India.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "Payments are non-refundable, including if a doctor declines your application. The only exception is a verified technical fault where no order was created, reported to DrCertificate within 24 hours.",
    },
    {
      question: "Will every employer or school accept the certificate?",
      answer:
        "Individual organisations set their own rules about whether they accept online telemedicine certificates. DrCertificate recommends checking with the recipient before applying.",
    },
  ],

  // ── Legal ─────────────────────────────────────────────────────────────────
  legalNotices: [
    {
      type: "warning",
      text: "DrCertificate is not an emergency service. If you are experiencing a medical emergency, contact your local emergency services immediately.",
    },
    {
      type: "info",
      text: "The doctors on this platform do not diagnose, treat or prescribe medication. This is a telemedicine administrative service providing documentation only.",
    },
  ],

  restrictions: [
    "Cannot be used for submission in India",
    "Cannot be used for legal or medico-legal purposes",
    "Cannot be used for insurance claims",
    "Not suitable for medical emergencies — call local emergency services",
    "Payment does not guarantee certificate issuance",
  ],

  refundPolicy:
    "All payments are non-refundable, including when a doctor declines an application. The sole exception is a verified platform technical fault where no order was created, reported within 24 hours of payment.",

  legalLinks: [
    {
      label: "Terms & Conditions",
      href: "https://drcertificate.com/terms-and-conditions",
    },
    {
      label: "Privacy Policy",
      href: "https://drcertificate.com/privacy-policy",
    },
    {
      label: "Refund Policy",
      href: "https://drcertificate.com/refund-policy",
    },
  ],

  // ── Footer ────────────────────────────────────────────────────────────────
  companyName: "DrCertificate",
  footerTagline:
    "Connecting patients with independent registered doctors for digital medical certificates across Southeast Asia.",
  footerLinks: [
    { label: "Terms & Conditions", href: "https://drcertificate.com/terms-and-conditions" },
    { label: "Privacy Policy", href: "https://drcertificate.com/privacy-policy" },
    { label: "Refund Policy", href: "https://drcertificate.com/refund-policy" },
    { label: "Official Site", href: "https://drcertificate.com" },
  ],
};

