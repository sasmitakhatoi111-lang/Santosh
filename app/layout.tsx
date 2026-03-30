import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  metadataBase: new URL("https://fokoro.com"),
  title: {
    default: "Fokoro.com - Ask better questions. Get trusted answers.",
    template: "%s | Fokoro.com"
  },
  description: "Fokoro combines high-quality Q&A, community discovery, and topic authority for reliable answers.",
  openGraph: {
    type: "website",
    title: "Fokoro.com",
    description: "SEO-first Q&A community for topic authority.",
    url: "https://fokoro.com"
  },
  alternates: { canonical: "https://fokoro.com" }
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
