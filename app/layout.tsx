import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { WebVitals } from "@/components/WebVitals";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="dark:text-white/87 bg-white font-body leading-relaxed text-brand-light-text transition-colors duration-200 dark:bg-brand-black">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Web Vitals tracking */}
          <WebVitals />

          {/* Skip to content link for accessibility */}
          <a href="#main" className="skip-to-content">
            Skip to main content
          </a>

          <div className="flex min-h-screen flex-col">
            <Header />

            <main
              id="main"
              className="mx-auto w-full flex-1 px-4 py-8 sm:px-6 sm:py-12 md:px-8 lg:px-12 xl:px-16"
            >
              {children}
            </main>

            <Footer />

            <BackToTop />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
