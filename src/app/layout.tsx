import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Medical Certificate Brands – Assignment",
  description:
    "Side-by-side homepages for DrCertificate and GetMedicalCertificate — a Next.js hiring assignment.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
