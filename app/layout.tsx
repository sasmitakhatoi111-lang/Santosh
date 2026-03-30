import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { getSiteUrl, toAbsoluteUrl } from "@/lib/site";

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Fokoro.com - Ask better questions. Get trusted answers.",
    template: "%s | Fokoro.com"
  },
  description: "Fokoro combines high-quality Q&A, community discovery, and topic authority for reliable answers.",
  alternates: {
    canonical: toAbsoluteUrl("/")
  },
  openGraph: {
    type: "website",
    url: toAbsoluteUrl("/"),
    siteName: "Fokoro.com",
    title: "Fokoro.com",
    description: "SEO-first Q&A community for topic authority."
  },
  twitter: {
    card: "summary_large_image",
    title: "Fokoro.com",
    description: "SEO-first Q&A community for topic authority."
  }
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
