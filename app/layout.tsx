import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/hooks/useLanguage";
import { Analytics } from "@vercel/analytics/next";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const SITE_URL = "https://pouskdev.vercel.app";
const SITE_TITLE = "Kaio Freire | Desenvolvedor Full-Stack & Back-End";
const SITE_DESCRIPTION =
  "Portfólio de Kaio Freire, Desenvolvedor Full-Stack & Back-End e estudante de Engenharia de Software. APIs REST com Node.js e Java/Spring Boot, front-end com Next.js, React e TypeScript, e sistemas e sites em produção. Disponível para vagas Júnior e Pleno.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Kaio Freire",
    "Kaio Augusto de Abreu Freire",
    "pouskzin",
    "Desenvolvedor Full-Stack",
    "Desenvolvedor Back-End",
    "Engenharia de Software",
    "Java",
    "Spring Boot",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Portfólio",
  ],
  authors: [{ name: "Kaio Freire", url: SITE_URL }],
  creator: "Kaio Freire",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  // Google Search Console: defina GOOGLE_SITE_VERIFICATION na Vercel com o código da meta tag.
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Kaio Freire Portfolio",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    type: "website",
    images: [{ url: "/projects/sempresobra.png", width: 1905, height: 921, alt: "Kaio Freire — Portfólio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/projects/sempresobra.png"],
  }
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kaio Augusto de Abreu Freire",
  alternateName: ["Kaio Freire", "pouskzin"],
  url: SITE_URL,
  jobTitle: "Desenvolvedor Full-Stack & Back-End",
  email: "mailto:kaioaugustofreire@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jacarezinho",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "UniFio – Centro Universitário das Faculdades Integradas de Ourinhos" },
    { "@type": "EducationalOrganization", name: "IFPR – Instituto Federal do Paraná" },
  ],
  knowsAbout: ["Java", "Spring Boot", "Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
  sameAs: [
    "https://www.linkedin.com/in/kaio-freire/",
    "https://github.com/pouskzin",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${jetbrainsMono.variable} font-sans antialiased min-h-screen flex flex-col bg-background text-text`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LanguageProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>

  );
}
