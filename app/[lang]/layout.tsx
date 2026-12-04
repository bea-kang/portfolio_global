import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MobileMenu } from "@/components/MobileMenu";
import { Nav } from "@/components/Nav";
import { CF_BEACON_TOKEN } from "@/lib/analytics";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { EMAIL, LINKEDIN_LABEL, LINKEDIN_URL } from "@/lib/profile";
import "../globals.css";

// Variable font, so in-between weights like 460 render as drawn.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  return {
    title:
      locale === "ko"
        ? "강예빈 | Product Manager"
        : "Yebeen (Bea) Kang | Product Manager",
    description:
      locale === "ko"
        ? "강예빈 PM/Product Owner 포트폴리오: 지그재그, 피어나, methinks 커머스·플랫폼 제품 작업"
        : "Portfolio of Yebeen (Bea) Kang, Product Manager / Product Owner: commerce and platform products for Zigzag, Piyonna, and methinks.",
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* No rule under the bar: content fades out beneath it instead. */}
        <header className="sticky top-0 z-40 bg-gradient-to-b from-background from-55% to-background/0">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
            <Link href={`/${lang}`} className="text-sm font-semibold tracking-tight">
              {lang === "ko" ? "강예빈" : "Yebeen (Bea) Kang"}
            </Link>
            <div className="flex items-center gap-4 sm:gap-6">
              <Nav lang={lang} />
              <LanguageSwitcher current={lang} />
              <MobileMenu lang={lang} />
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer>
          <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-10 text-xs text-soft sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()}{" "}
              {lang === "ko" ? "강예빈" : "Yebeen (Bea) Kang"}
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={`mailto:${EMAIL}`}
                className="transition-colors hover:text-foreground"
              >
                {EMAIL}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {LINKEDIN_LABEL} ↗
              </a>
            </div>
          </div>
        </footer>
        {/* Page views, referrers and countries, no cookies and no consent
            banner. Loads after the page is interactive so it never delays
            the first paint. */}
        {CF_BEACON_TOKEN ? (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            strategy="afterInteractive"
            data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })}
          />
        ) : null}
      </body>
    </html>
  );
}
