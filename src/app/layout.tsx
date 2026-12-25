import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Noto_Sans_Devanagari,
  Source_Serif_4,
} from "next/font/google";
import { AccessibilityProvider } from "@/components/accessibility/AccessibilityProvider";
import { AccessibilityToolbar } from "@/components/accessibility/AccessibilityToolbar";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { Footer } from "@/components/layout/Footer";
import { ImpersonationAlertBar } from "@/components/layout/ImpersonationAlertBar";
import { Navbar } from "@/components/layout/Navbar";
import { SkipLink } from "@/components/layout/SkipLink";
import { clientConfig, validateClientConfig } from "@/config/clientConfig";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-source-serif-4",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
  preload: false,
});

// Fail loudly at build or startup if statutory config invariants are violated.
validateClientConfig(clientConfig);

function resolveMetadataBase(): URL {
  const configuredUrl = clientConfig.brand.websiteUrl?.trim();
  if (!clientConfig.isDemoMode && configuredUrl?.startsWith("http")) {
    return new URL(configuredUrl);
  }
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercelHost) {
    return new URL(
      vercelHost.startsWith("http") ? vercelHost : `https://${vercelHost}`,
    );
  }
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: {
    default: `${clientConfig.brand.tradeName} | SEBI-Registered Research Analyst`,
    template: `%s | ${clientConfig.brand.tradeName}`,
  },
  description: `Statutory disclosures, Investor Charter, monthly complaints data, research plans, and grievance redressal details for ${clientConfig.brand.tradeName} (SEBI Reg. No.: ${clientConfig.brand.sebiRegNo}).`,
  robots: clientConfig.isDemoMode
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${sourceSerif4.variable} ${jetbrainsMono.variable} ${notoSansDevanagari.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900 antialiased">
        <LanguageProvider>
          <AccessibilityProvider>
            <SkipLink />
            <DemoBanner />
            <ImpersonationAlertBar />
            <Navbar />
            <main
              id="main-content"
              tabIndex={-1}
              className="flex-1 scroll-mt-24 focus:outline-none"
            >
              {children}
            </main>
            <Footer />
            <AccessibilityToolbar />
          </AccessibilityProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
