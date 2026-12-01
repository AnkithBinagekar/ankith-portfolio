import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/providers/motion-provider";
import { InterfaceProvider } from "@/components/providers/interface-provider";
import { CommandPalette } from "@/components/ui/command-palette";
import { InteractiveTerminal } from "@/components/ui/interactive-terminal";
import { SiteChrome } from "@/components/ui/site-chrome";
import { serializeJsonLd, siteConfig } from "@/lib/site";
import { socials } from "@/data/socials";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteConfig.url,
  title: {
    default: siteConfig.title,
    template: "%s | Ankith Binagekar",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "Ankith Binagekar",
    "Full-Stack Developer",
    "Backend Engineer",
    "AI & Machine Learning",
    "React",
    "FastAPI",
    "Python",
    "Docker",
    "AWS",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: siteConfig.name,
        url: siteConfig.url.toString(),
        jobTitle: "Full-Stack Developer",
        email: socials.email,
        sameAs: socials.links.map((link) => link.url),
      },
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url.toString(),
        description: siteConfig.description,
      },
    ],
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${GeistMono.variable} dark antialiased`}
      style={{ colorScheme: "dark" }}
    >
      <body className="font-sans bg-background text-foreground min-h-screen flex flex-col selection:bg-accent/30 selection:text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        />
        <a
          href="#main-content"
          className="sr-only fixed left-6 top-6 z-[80] rounded-lg bg-surface px-4 py-2 text-sm font-medium text-foreground shadow-lg ring-1 ring-border focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-accent"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <InterfaceProvider>
            <SiteChrome />
            <Header />
            <main id="main-content" className="flex-grow">
              {children}
            </main>
            <Footer />
            <CommandPalette />
            <InteractiveTerminal />
          </InterfaceProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
