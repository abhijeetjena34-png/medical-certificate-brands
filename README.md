# Medical Certificate Brands – Next.js Assignment

A single Next.js (App Router + TypeScript + Tailwind CSS) application that renders two distinct medical certificate brand homepages—**DrCertificate** and **GetMedicalCertificate**—from a shared component architecture with strict compile-time brand isolation.

## Routes

| Route | Description |
| --- | --- |
| `/` | Neutral reviewer landing page with links to both brand homepages and an architecture summary |
| `/drcertificate` | **DrCertificate** homepage (Southeast Asia, 10 countries, ages 16+) |
| `/getmedicalcertificate` | **GetMedicalCertificate** homepage (Europe & EEA, 40+ countries, from €34.99) |

## Tech Stack

- **Framework:** Next.js 16.4.6 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **Linting:** ESLint 9 (`eslint-config-next`)

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Validation & Production Build

```bash
# TypeScript check
npx tsc --noEmit

# Lint check
npm run lint

# Production build
npm run build

# Run production server locally
npm run start
```

## Deploying to Vercel

This project includes a `vercel.json` configuration and is ready for zero-config deployment to Vercel:

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`, `npm install`).
4. Click **Deploy**.

Alternatively, deploy via the Vercel CLI:
```bash
npx vercel
```
