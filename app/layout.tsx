import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
    { media: "(prefers-color-scheme: light)", color: "#f3f4f6" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
  colorScheme: "light dark",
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
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body
        className={`${inter.variable} relative flex min-h-screen flex-col bg-paper pt-28 font-sans text-ink antialiased sm:pt-26`}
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
            then applies the saved theme. */}
        <Script id="theme-bootstrap" strategy="beforeInteractive">
          {`(function(){try{var h=document.head;if(h){for(var n=h.firstChild;n;n=n.nextSibling){if(n.nodeType===8&&String(n.nodeValue).indexOf("This site is hosted on Netlify")!==-1){h.removeChild(n);break;}}}}catch(e){}try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(e){}})();`}
        </Script>

        {/* Soft pastel blobs behind the page, as in the reference site. */}
        <div
          aria-hidden="true"
          className="blob-a pointer-events-none absolute -right-40 top-[-6rem] -z-10 h-[31.25rem] w-[31.25rem] rounded-full opacity-50 blur-[10rem] sm:w-[68.75rem] sm:opacity-100"
        />
        <div
          aria-hidden="true"
          className="blob-b pointer-events-none absolute left-[-35rem] top-[-1rem] -z-10 h-[31.25rem] w-[50rem] rounded-full opacity-50 blur-[10rem] sm:w-[68.75rem] sm:opacity-100 md:left-[-33rem] lg:left-[-28rem] xl:left-18 2xl:left-18"
        />

        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-paper"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main
          id="content"
          className="relative flex flex-1 flex-col items-center px-4"
        >
          {children}
        </main>
        <SiteFooter />
        <ThemeToggle />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
