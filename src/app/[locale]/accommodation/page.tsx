import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { InternalHero } from "@/components/layout/InternalHero";
import { RoomCard } from "@/components/rooms/RoomCard";
import { accommodationPath } from "@/config/navigation";
import { versionedPublicImage } from "@/config/publicImages";
import { getRoomShowcase } from "@/config/rooms";
import { messages } from "@/i18n";
import { isLanguage } from "@/i18n/routing";
import "./AccommodationPage.css";

type AccommodationProps = PageProps<"/[locale]/accommodation">;

export async function generateMetadata({ params }: AccommodationProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const { title, description } = messages[locale].rooms;
  return { title, description };
}

export default async function AccommodationPage({ params }: AccommodationProps) {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const labels = messages[locale].rooms;
  const items = getRoomShowcase(locale);

  return (
    <main className="accommodation-page">
      <InternalHero
        size="tall"
        image={versionedPublicImage("/images/rooms/hero.webp")}
        eyebrow={labels.heroEyebrow}
        heading={labels.title}
        language={locale}
        pagePath={accommodationPath}
      />
      <Breadcrumb language={locale} current={labels.title} className="accommodation-page__breadcrumb" />
      <div className="rooms-page rooms-page--catalogue">
        <div className="rooms-page__heading">
          <p>{labels.description}</p>
        </div>
        <div className="room-catalogue">
          {items.map((room) => <RoomCard key={room.id} room={room} labels={labels} language={locale} heading="h2" />)}
        </div>
      </div>
    </main>
  );
}
