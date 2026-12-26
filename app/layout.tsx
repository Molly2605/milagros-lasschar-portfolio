import type { Metadata } from "next";

import { Manrope } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorDot from "@/components/CursorDot";
import PageLoader from "@/components/PageLoader";

import { LanguageProvider } from "@/components/LanguageProvider";
import { ArgentinaModeProvider } from "@/components/ArgentinaModeProvider";
import AccessibilityTools from "@/components/AccessibilityTools";
import PixelSnow from "@/components/PixelSnow";

/* import "@n8n/chat/style.css"; */

/* import LumyChat from "@/components/LumyChat"; */

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://milagros-lasschar-portfolio.netlify.app"
  ),
  applicationName: "Milagros Belén Lasschar",

  title: {
    default:
      "Milagros Belén Lasschar | Software Developer y Diseñadora UX/UI",
    template: "%s | Milagros Belén Lasschar",
  },

  description:
    "Portfolio de Milagros Belén Lasschar: Software Developer y diseñadora UX/UI, con experiencia como Salesforce CRM Administrator y Salesforce Developer. React, Next.js y soluciones digitales.",

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.png", type: "image/png", sizes: "48x48" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },

  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Milagros Belén Lasschar",
    title:
      "Milagros Belén Lasschar | Software Developer y Diseñadora UX/UI",
    description:
      "Software Developer y diseñadora UX/UI, con experiencia como Salesforce CRM Administrator y Salesforce Developer. Especializada en React, Next.js y productos digitales.",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Milagros Belén Lasschar",
  alternateName: "Molly Folly",
  url: "https://milagros-lasschar-portfolio.netlify.app/",
  inLanguage: "es-AR",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Milagros Belén Lasschar",
  jobTitle: "Software Developer, UX/UI Designer, Salesforce CRM Administrator and Salesforce Developer",
  url: "https://milagros-lasschar-portfolio.netlify.app/",
  sameAs: [
    "https://github.com/Molly2605",
    "https://www.linkedin.com/in/milagros-lasschar-software-developer/",
  ],
  worksFor: {
    "@type": "Organization",
    name: "VV Consulting",
  },
  knowsAbout: [
    "Software Development",
    "React",
    "Next.js",
    "TypeScript",
    "REST APIs",
    "Salesforce CRM",
    "Salesforce CRM Administration",
    "Salesforce Development",
    "UX/UI Design",
    "Artificial Intelligence",
    "Automation",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={manrope.variable}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />

        <CursorDot />
        <PageLoader />

        <ArgentinaModeProvider>
          <PixelSnow
            className="pixel-snow-background"
            color="#ffffff"
            variant="snowflake"
            density={0.5}
            speed={1}
            wind={0.25}
            flakeSize={1}
            pixelSize={3}
            glow={0.8}
            mouseInteraction
            sway={0.5}
            twinkle={0.35}
            accumulate={false}
            depth={0.6}
            brightness={1}
            fade={0}
            opacity={0.45}
            intro
            lightMode={false}
            aria-hidden="true"
          />
          {/* NormalModeParticles remains in components but is intentionally not mounted. */}
          <LanguageProvider>
            <AccessibilityTools />
            <Navbar />

            <main id="main-content" className="min-h-screen" tabIndex={-1}>
              {children}
            </main>

            {/* 🤖 <LumyChat /> */}

            <Footer />
          </LanguageProvider>
        </ArgentinaModeProvider>
      </body>
    </html>
  );
}
