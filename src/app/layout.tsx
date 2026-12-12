import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import { LangProvider } from "@/lib/i18n";
import { identity, meta } from "@/content/profile";
import "./globals.css";
import "./portfolio.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

// Trocar por um domínio próprio quando houver — basta definir NEXT_PUBLIC_SITE_URL
// nas variáveis de ambiente do projeto na Vercel.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://luizmoreira-dev.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: meta.title.pt,
  description: meta.description.pt,
  authors: [{ name: identity.name, url: identity.github }],
  keywords: [
    "AI Engineer",
    "LLM",
    "RAG",
    "agent evaluation",
    "machine learning",
    "Luiz Moreira",
  ],
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    alternateLocale: "en_US",
    url: siteUrl,
    siteName: identity.name,
    title: meta.title.pt,
    description: meta.description.pt,
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title.pt,
    description: meta.description.pt,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${display.variable} ${mono.variable} v3-root`}>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
