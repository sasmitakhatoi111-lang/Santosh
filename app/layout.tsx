import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Fokoro.com - Ask better questions. Get trusted answers.",
    template: "%s | Fokoro.com"
  },
  description: "Fokoro combines high-quality Q&A, community discovery, and topic authority for reliable answers.",
  openGraph: {
    type: "website",
    title: "Fokoro.com",
    description: "SEO-first Q&A community for topic authority.",
    url: siteUrl
  },
  alternates: { canonical: siteUrl }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
