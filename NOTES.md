# Project Notes & Audit

## 1. Three Most Important Usability / Content Problems on Each Original Homepage

### DrCertificate (`https://drcertificate.com/`)
1. **Critical usage restrictions are buried rather than surfaced upfront:**
   - **Problem:** Certificates from DrCertificate cannot be used for submission in India, for legal/medico-legal purposes, or for insurance claims, and the service does not diagnose, treat, or prescribe. On the original site, these critical disqualifiers are separated into policy/FAQ text rather than shown prominently before a user starts an application.
   - **Evidence & Source:** [https://drcertificate.com/](https://drcertificate.com/) and [https://drcertificate.com/refund-policy](https://drcertificate.com/refund-policy) / [https://drcertificate.com/terms-and-conditions](https://drcertificate.com/terms-and-conditions).
2. **Non-refundable payment terms are not paired clearly with the primary CTA and pricing:**
   - **Problem:** Payment covers the independent doctor's time to review the questionnaire and does not guarantee certificate issuance. Users who assume they are buying a guaranteed certificate risk losing their fee (e.g., SGD 25 / MYR 30 / PHP 399) if declined or rejected by an employer/airline.
   - **Evidence & Source:** [https://drcertificate.com/refund-policy](https://drcertificate.com/refund-policy) ("Payments are non-refundable...").
3. **Country-dependent pricing and 16+ eligibility lack a quick pre-check summary:**
   - **Problem:** Because pricing varies across 10 Southeast Asian countries and eligibility is restricted to users aged 16+, visitors must hunt across pages or start the flow to confirm whether their country and age qualify.
   - **Evidence & Source:** [https://drcertificate.com/](https://drcertificate.com/).

### GetMedicalCertificate (`https://www.getmedicalcertificate.com/`)
1. **Direct contradiction between homepage/contact refund claims and the Payments & Refunds Policy:**
   - **Problem:** Homepage and contact messaging has implied a "pay only if a certificate is issued" model, whereas the linked official Payments & Refunds Policy (operated by HealthVenture OÜ) explicitly states that payments are **non-refundable** even if the consulting doctor declines to issue a certificate (except for a verified platform technical fault where no order was created, reported within 24 hours).
   - **Evidence & Source:** [https://www.getmedicalcertificate.com/](https://www.getmedicalcertificate.com/) vs. [https://www.getmedicalcertificate.com/payments-and-refunds](https://www.getmedicalcertificate.com/payments-and-refunds).
2. **Emergency notice and scope boundaries need stronger visual hierarchy:**
   - **Problem:** While the site covers 40+ European/EEA countries with same-day PDF delivery from €34.99, emergency care guidance (calling 112 in the EU) and scope limits (not for in-person diagnosis/treatment or regulated occupational roles) are easy to miss when scanning quickly for a fast note.
   - **Evidence & Source:** [https://www.getmedicalcertificate.com/](https://www.getmedicalcertificate.com/).
3. **Acceptance by third parties is not guaranteed:**
   - **Problem:** Emphasizing fast PDF delivery and EU eIDAS/doctor registration can lead users to assume universal acceptance, even though individual employers, schools, or institutions set their own acceptance policies.
   - **Evidence & Source:** [https://www.getmedicalcertificate.com/](https://www.getmedicalcertificate.com/) and [https://www.getmedicalcertificate.com/terms-and-conditions](https://www.getmedicalcertificate.com/terms-and-conditions).

---

## 2. What Was Improved and Why

- **Prominent Legal & Emergency Banners (`LegalBanner.tsx`):** Placed immediately below the hero so emergency warnings (including `112` for GetMedicalCertificate) and non-diagnostic disclaimers are seen before users click into an application.
- **Explicit Restrictions Section (`Restrictions.tsx`):** Grouped each brand's disqualifiers (e.g., no India/legal/insurance use for DrCertificate; no emergency/in-person replacement for GetMedicalCertificate) into a scannable checklist.
- **Transparent Pricing & Refund Notice (`Pricing.tsx`):** Paired each brand's verified pricing display with an amber callout stating the authoritative refund policy upfront, eliminating surprise declines.
- **Accessible Navigation & FAQ (`Navbar.tsx`, `Faq.tsx`):** Added skip-to-content link, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), keyboard-accessible mobile drawer (`aria-expanded`, `aria-controls`), and accordion FAQs (`aria-expanded`, `aria-controls`, `role="region"`).
- **Neutral Reviewer Root Page (`src/app/page.tsx`):** Allows reviewers to inspect both brand routes (`/drcertificate` and `/getmedicalcertificate`) cleanly without mixing either brand's identity into `/` .

---

## 3. Shared Components vs. Brand-Specific Elements

### Shared Components (`src/components/`)
- `BrandHomepage.tsx` — Page shell composing all sections from a single `BrandConfig` prop.
- `Navbar.tsx` — Sticky header, typographic wordmark, desktop nav, responsive mobile menu, and primary CTA.
- `Hero.tsx` — Trust badge, headline, subheadline, primary/secondary CTAs, and pricing teaser.
- `LegalBanner.tsx` — Emergency, warning, and info banners.
- `Certificates.tsx` — Responsive 4-card grid for certificate types.
- `HowItWorks.tsx` — 3-step numbered process with desktop connector line.
- `Pricing.tsx` — Pricing card with refund policy callout and CTA.
- `Restrictions.tsx` — Scannable list of limitations and exclusions.
- `Faq.tsx` — Interactive, keyboard-accessible accordion.
- `Footer.tsx` — Brand summary, external legal links, copyright, and administrative disclaimer.

### Brand-Specific Elements (`src/config/` & `src/app/`)
- `src/types/brand.ts` — TypeScript contract (`BrandConfig`, `BrandTheme`, etc.) ensuring every brand provides complete, isolated data.
- `src/config/drcertificate.ts` — DrCertificate copy, teal/cyan palette, 4 Southeast Asia certificate types, country pricing examples, 16+ / 10-country details, India/legal/insurance restrictions, and `drcertificate.com` links.
- `src/config/getmedicalcertificate.ts` — GetMedicalCertificate copy, blue/indigo palette, 4 Europe/EEA certificate types, €34.99 pricing, 112 emergency notice, HealthVenture OÜ legal attribution, and `getmedicalcertificate.com` links.
- `src/app/drcertificate/page.tsx` and `src/app/getmedicalcertificate/page.tsx` — Dedicated routes importing only their respective config object, preventing any cross-brand leakage at compile time.

---

## 4. What Would Be Needed to Add a Third Brand

1. **Create a new config file** in `src/config/<newbrand>.ts` implementing the `BrandConfig` interface from `src/types/brand.ts` (copy, theme Tailwind classes, certificates, steps, pricing, FAQs, legal notices, restrictions, and verified links).
2. **Export it** from `src/config/index.ts` and add its `id` literal to `BrandConfig["id"]` in `src/types/brand.ts`.
3. **Add a new route** at `src/app/<newbrand>/page.tsx` importing only that brand's config and rendering `<BrandHomepage config={newBrandConfig} />`.
4. **Add a card** on `src/app/page.tsx` so reviewers can navigate to `/<newbrand>`.
No changes to any shared UI component are required unless the new brand introduces a wholly new section type.

---

## 5. Verified Facts, Unresolved Contradictions, and Design Assumptions

### Verified Facts
- **DrCertificate (`drcertificate.com`):** Four primary certificate types (Sick Leave, Medical Fitness, Unfit to Fly, General Medical); 10 Southeast Asian countries; ages 16+; country-dependent pricing (e.g., SGD 25, MYR 30, PHP 399) via Stripe; doctors do not diagnose, treat, or prescribe; not valid for submission in India, legal purposes, or insurance claims; payments are non-refundable if a doctor declines (only exception: verified technical fault where no order was created, reported within 24 hours).
- **GetMedicalCertificate (`getmedicalcertificate.com`):** Four primary certificate types (Sick Leave, Fitness, Sports Fitness, General Medical); 40+ countries across Europe and the EEA; starting price €34.99; same-day PDF delivery by registered doctors; operated by HealthVenture OÜ; emergency services (112) required for emergencies.

### Unresolved Contradictions
- **GetMedicalCertificate Refund Policy Contradiction:** Homepage/contact claims have implied that customers only pay if a certificate is issued, whereas the linked Payments & Refunds Policy (`https://www.getmedicalcertificate.com/payments-and-refunds`, HealthVenture OÜ) states that all payments are non-refundable even when a doctor declines to issue a certificate (except for a verified platform technical fault where no order was created, reported within 24 hours). This implementation **does not repeat the contradictory homepage promise**; instead, it displays the authoritative Payments & Refunds Policy terms and notes the discrepancy in the FAQ and pricing notice.

### Design Assumptions
- **Typographic Wordmarks & Colour Palettes:** Official downloadable logo assets and exact hex design tokens could not be verified from static inspection; therefore, clearly identified typographic wordmarks and visually appropriate palettes (deep teal/cyan for DrCertificate; deep blue/indigo for GetMedicalCertificate) were used without claiming them as official brand assets.
- **No Medical Intake Forms:** Per the brief, this app does not collect real health data. All application CTAs link directly to the verified official websites (`https://drcertificate.com` and `https://www.getmedicalcertificate.com`).

---

## 6. Validation Commands and Actual Results

All checks were run after the final code edit:

1. **TypeScript Type Check:**
   - Command: `npx tsc --noEmit`
   - Result: Exited with code `0` (no errors, verified after final UI/theme edits).

2. **ESLint:**
   - Command: `npm run lint`
   - Result: Exited with code `0` (no warnings or errors, verified after final UI/theme edits).

3. **Production Build (`next build --webpack`):**
   - Command: `npm run build`
   - Result: Exited with code `0` on clean build (`Compiled successfully`, static routes `/`, `/_not-found`, `/drcertificate`, `/getmedicalcertificate`, Tailwind CSS bundle `32428` bytes).
   - *Note:* `package.json` uses `next build --webpack` because Next.js 16.4.6 Turbopack's PostCSS child-process IPC panicked in the Windows sandbox (`node process exited before we could connect to it with exit code: 0`). Webpack + `@tailwindcss/postcss` builds cleanly and is fully compatible with Vercel.

4. **Prerendered HTML Brand-Isolation Verification:**
   - Verified `.next/server/app/index.html`, `.next/server/app/drcertificate.html`, and `.next/server/app/getmedicalcertificate.html`:
     - `drcertificate.html`: contains `DrCertificate` and `India` restriction; does **not** contain `GetMedical` or `34.99`.
     - `getmedicalcertificate.html`: contains `GetMedical` and `34.99`; does **not** contain `DrCertificate` or `India`.
   - **Live Browser & Responsive Testing (Chrome DevTools):**
     - Tested `/`, `/drcertificate`, and `/getmedicalcertificate` on Desktop (`1440×900`) and Mobile (`375×812`) with zero console errors.
     - Verified mobile navigation drawer open/close (`375×812`) and FAQ accordion expand/collapse on both brand routes, with no horizontal overflow.

