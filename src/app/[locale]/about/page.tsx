import type { Metadata } from "next";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { notFound } from "next/navigation";
import { AboutIdentity } from "@/components/about/AboutIdentity";
import { HotelLocation } from "@/components/about/HotelLocation";
import { HotelStatistics } from "@/components/about/HotelStatistics";
import { InternalHero } from "@/components/layout/InternalHero";
import { aboutPath } from "@/config/navigation";
import { messages } from "@/i18n";
import { isLanguage, languages } from "@/i18n/routing";
import hero from "../../../../public/images/about/hero.webp";
import identity from "../../../../public/images/about/identity.webp";
import "./AboutPage.css";

type AboutPageProps = PageProps<"/[locale]/about">;

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const { links, aboutPage } = messages[locale];
  return { title: links.about, description: aboutPage.identity.paragraphs[0] };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const { links, aboutPage } = messages[locale];
  const { tag } = languages[locale];

  return (
    <main className="about-page">
      <InternalHero image={hero} {...aboutPage.hero} language={locale} pagePath={aboutPath} />
      <Breadcrumb language={locale} current={links.about} className="about-page__shell" />
      <AboutIdentity labels={aboutPage.identity} image={identity} />
      <HotelStatistics labels={aboutPage.statistics} locale={tag} />
      <HotelLocation labels={aboutPage.location} locale={tag} />
    </main>
  );
}
