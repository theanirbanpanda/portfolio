import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Anirban Panda — Product Manager",
    template: "%s — Anirban Panda",
  },
  description: site.description,
  applicationName: "Anirban Panda — Portfolio",
  authors: [{ name: "Anirban Panda", url: site.url }],
  creator: "Anirban Panda",
  keywords: [
    "Product Manager",
    "AI Product Manager",
    "Portfolio",
    "Case studies",
    "Product teardowns",
    "Anirban Panda",
    "RAG",
    "LLM evals",
    "Fintech",
    "JobLoop",
    "SubSplit",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: "Anirban Panda",
    title: "Anirban Panda — Product Manager",
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anirban Panda — Product Manager",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06080b" },
    { media: "(prefers-color-scheme: light)", color: "#06080b" },
  ],
  colorScheme: "dark light",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anirban Panda",
  jobTitle: "Product Manager",
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: [site.linkedin, site.github],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Engineering and Management, Kolkata",
  },
  knowsAbout: [
    "Product management",
    "AI product management",
    "LLM evaluation",
    "RAG pipelines",
    "Workflow automation",
    "Product teardowns",
    "Fintech",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body
        className={`${display.variable} ${sans.variable} ${mono.variable} flex min-h-screen flex-col bg-paper font-sans text-ink antialiased`}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}}catch(e){}})();`,
          }}
        />
        {/* Netlify injects a hosting-facts HTML comment into <head> on *.netlify.app.
            React 19 hydrates <head> node-for-node, so that comment causes a
            hydration mismatch. beforeInteractive runs right before hydration
            (via Next's bootstrap queue), removing the host comment first; it
            then applies the saved theme. Keeping no manual <head> here also
            keeps Next's metadata hoisted and matched by attributes. */}
        <Script id="theme-bootstrap" strategy="beforeInteractive">
          {`(function(){try{var h=document.head;if(h){for(var n=h.firstChild;n;n=n.nextSibling){if(n.nodeType===8&&String(n.nodeValue).indexOf("This site is hosted on Netlify")!==-1){h.removeChild(n);break;}}}}catch(e){}try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(e){}})();`}
        </Script>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-[0.14em] focus:text-paper"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
