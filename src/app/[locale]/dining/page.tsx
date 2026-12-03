import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { InternalHero } from "@/components/layout/InternalHero";
import { PhotoLoop } from "@/components/ui/PhotoLoop";
import { diningPath } from "@/config/navigation";
import { listPublicImages, versionedPublicImage } from "@/config/publicImages";
import { messages } from "@/i18n";
import { isLanguage } from "@/i18n/routing";
import "./DiningPage.css";

type DiningProps = PageProps<"/[locale]/dining">;

const photoFolder = "/images/dining/la-pizza";
const restaurantName = "La Pizza";

function restaurantPhotos() {
  const paths = listPublicImages(photoFolder);
  const cover = paths.find((path) => /\/hero\.[^.]+$/i.test(path));
  const gallery = paths
    .filter((path) => path !== cover)
    .map(versionedPublicImage)
    .filter((src) => src !== undefined);
  const hero = (cover && versionedPublicImage(cover)) || gallery[0];
  return { hero, photos: gallery };
}

export async function generateMetadata({ params }: DiningProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const { links, diningPage } = messages[locale];
  return { title: `${restaurantName} | ${links.dining}`, description: diningPage.description };
}

export default async function DiningPage({ params }: DiningProps) {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const { diningPage, links, poolsPage } = messages[locale];
  const title = links.dining;
  const { hero, photos } = restaurantPhotos();

  return (
    <main className="dining-page">
      <InternalHero image={hero} eyebrow={restaurantName} heading={title} language={locale} pagePath={diningPath} />
      <Breadcrumb language={locale} current={title} className="dining-page__shell" />

      <div className="dining-page__shell dining-page__body">
        <section className="dining-page__restaurant" aria-labelledby="la-pizza-title">
          <div className="dining-page__content">
            <h2 id="la-pizza-title" lang="en" dir="ltr">{restaurantName}</h2>
            <p>{diningPage.description}</p>
          </div>

          <dl className="dining-page__details">
            <div>
              <dt>{diningPage.hoursLabel}</dt>
              <dd>{diningPage.hours}</dd>
            </div>
            <div>
              <dt>{diningPage.menuLabel}</dt>
              <dd>{diningPage.menu}</dd>
            </div>
          </dl>
        </section>

        {photos.length > 0 ? (
          <PhotoLoop photos={photos} labels={{
            gallery: diningPage.gallery,
            photo: diningPage.imageAlt,
            pause: poolsPage.pause,
            resume: poolsPage.resume,
          }} />
        ) : (
          <p className="dining-page__photo-pending">{diningPage.photoPending}</p>
        )}
      </div>
    </main>
  );
}
