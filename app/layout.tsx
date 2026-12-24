import type { Metadata } from "next";
import "./globals.css";
import { Footer, Header } from "@/components/ui";
import { site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tayyab Ali | AI Engineer and Full Stack Developer for Hire",
    template: "%s | Tayyab Ali",
  },
  description: site.description,
  keywords: [
    "hire AI developer remote",
    "AI Engineer",
    "Full Stack Developer",
    "AI chatbot developer",
    "RAG developer",
    "LangGraph developer",
    "Next.js developer",
  ],
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: `${site.name} — ${site.role}`,
    title: "Tayyab Ali | AI Engineer and Full Stack Developer for Hire",
    description: site.description,
    images: [{ url: `${siteUrl}${site.photo}`, alt: `${site.name}, ${site.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tayyab Ali | AI Engineer and Full Stack Developer for Hire",
    description: site.description,
    images: [`${siteUrl}${site.photo}`],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
