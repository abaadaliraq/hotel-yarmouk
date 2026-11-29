import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { InternalHero } from "@/components/layout/InternalHero";
import { inquiries, type EventKind } from "@/config/events";
import { homePath, meetingsPath, weddingsPath } from "@/config/navigation";
import { versionedPublicImage } from "@/config/publicImages";
import { messages } from "@/i18n";
import { languages, localizedPath, type Language } from "@/i18n/routing";
import { EventInquiryForm } from "./EventInquiryForm";
import { MeetingVenues } from "./MeetingVenues";
import { WeddingGallery } from "./WeddingGallery";
import { WeddingIntroduction } from "./WeddingIntroduction";
import { WeddingMark } from "./WeddingMark";
import "./WeddingPage.css";

function getWeddingImages() {
  const folder = join(process.cwd(), "public", "images", "weddings");
  const filenames = existsSync(folder)
    ? readdirSync(folder, { withFileTypes: true })
        .filter((entry) => entry.isFile() && /\.(webp|jpe?g|png|avif)$/i.test(entry.name))
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    : [];
  const isHero = (name: string) => /^hero\./i.test(name);
  const cover = filenames.find((name) => name === "hero.webp") ?? filenames.find(isHero);
  const photos = filenames
    .filter((name) => !isHero(name))
    .map((name) => versionedPublicImage(`/images/weddings/${name}`))
    .filter((src) => src !== undefined);
  const hero = (cover && versionedPublicImage(`/images/weddings/${cover}`)) || photos[0];
  return { hero, photos: photos.length > 0 ? photos : hero ? [hero] : [] };
}

function getMeetingImages() {
  const photos = ["01", "02", "03", "04", "05", "06"]
    .map((slot) => versionedPublicImage(`/images/meetings/gallery-${slot}.webp`))
    .filter((src) => src !== undefined);
  return { hero: versionedPublicImage("/images/meetings/hero.webp") ?? photos[0], photos };
}

export function EventPage({ locale, kind }: { locale: Language; kind: EventKind }) {
  const { links, aboutPage, weddingPage, meetingPage, rooms } = messages[locale];
  const isMeeting = kind === "meetings";
  const content = isMeeting ? meetingPage : weddingPage;
  const title = isMeeting ? links.meetings : links.weddings;
  const { hero, photos } = isMeeting ? getMeetingImages() : getWeddingImages();

  return (
    <main className="wedding-page" data-event-kind={kind}>
      <InternalHero size="tall" image={hero} {...content.hero} language={locale} pagePath={isMeeting ? meetingsPath : weddingsPath} />
      <nav className="wedding-breadcrumb" aria-label={aboutPage.breadcrumb}>
        <ol>
          <li><Link href={localizedPath(locale, homePath)}>{links.home}</Link></li>
          <li aria-current="page"><span aria-hidden="true">/</span>{title}</li>
        </ol>
      </nav>
      <WeddingIntroduction labels={content.introduction} plan={content.form.heading} inquiryId={inquiries[kind].id} />
      {isMeeting && <MeetingVenues labels={meetingPage.venues} names={meetingPage.form.venues} />}
      {photos.length > 0 ? (
        <WeddingGallery photos={photos} label={content.gallery} controls={rooms} dir={languages[locale].direction} compact={!isMeeting} />
      ) : (
        <section className="event-gallery-pending" aria-label={content.gallery}>
          <WeddingMark />
          <p>{content.galleryPending}</p>
        </section>
      )}
      <EventInquiryForm kind={kind} labels={content.form} />
    </main>
  );
}
