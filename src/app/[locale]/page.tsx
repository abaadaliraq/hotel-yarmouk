import { notFound } from "next/navigation";
import { AboutSection } from "@/components/home/AboutSection";
import { ExploreBaghdadSection } from "@/components/home/ExploreBaghdadSection";
import { FacilitiesSection } from "@/components/home/FacilitiesSection";
import { Hero } from "@/components/home/Hero";
import { HotelSelectorSlot } from "@/components/home/HotelSelectorSlot";
import { RoomsSection } from "@/components/home/RoomsSection";
import { VirtualExperienceSection } from "@/components/home/VirtualExperienceSection";
import { aboutPath, showExploreBaghdad } from "@/config/navigation";
import { messages } from "@/i18n";
import { isLanguage, localizedPath } from "@/i18n/routing";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();

  return (
    <main id="home">
      <Hero />
      <HotelSelectorSlot language={locale} />
      <AboutSection labels={messages[locale].aboutHotel} href={localizedPath(locale, aboutPath)} />
      <RoomsSection language={locale} />
      <FacilitiesSection language={locale} />
      <VirtualExperienceSection language={locale} />
      {showExploreBaghdad && <ExploreBaghdadSection language={locale} />}
    </main>
  );
}
