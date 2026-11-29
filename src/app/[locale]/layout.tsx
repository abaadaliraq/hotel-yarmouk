import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Sans_Arabic, Jost, Noto_Naskh_Arabic, Noto_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { FooterBanner } from "@/components/layout/FooterBanner";
import { Header } from "@/components/layout/Header";
import { messages } from "@/i18n";
import { isLanguage, languageKeys, languages } from "@/i18n/routing";
import logo from "../../../public/images/logo.png";
import "../globals.css";
import "../MobileLayout.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  preload: false,
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
  preload: false,
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-arabic",
  preload: false,
});

const naskhArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-naskh-arabic",
  preload: false,
});

export function generateStaticParams() {
  return languageKeys.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();

  return {
    title: { default: messages[locale].hotel, template: `%s | ${messages[locale].hotel}` },
    icons: { icon: logo.src },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();

  const { tag, direction } = languages[locale];
  return (
    <html lang={tag} dir={direction} data-scroll-behavior="smooth" className={`${cormorant.variable} ${jost.variable} ${notoArabic.variable} ${plexArabic.variable} ${locale === "ar" ? naskhArabic.variable : ""}`}>
      <body>
        <Header language={locale} labels={messages[locale]} />
        {children}
        <FooterBanner />
        <Footer language={locale} />
      </body>
    </html>
  );
}
