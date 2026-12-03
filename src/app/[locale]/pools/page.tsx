import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { InternalHero } from "@/components/layout/InternalHero";
import { PhotoLoop } from "@/components/ui/PhotoLoop";
import { poolsPath } from "@/config/navigation";
import { listPublicImages, versionedPublicImage } from "@/config/publicImages";
import { messages } from "@/i18n";
import { isLanguage } from "@/i18n/routing";
import "./PoolsPage.css";

type PoolsProps = PageProps<"/[locale]/pools">;


export async function generateMetadata({ params }: PoolsProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const { links, poolsPage } = messages[locale];
  return { title: links.pools, description: poolsPage.description };
}

export default async function PoolsPage({ params }: PoolsProps) {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const { links, poolsPage } = messages[locale];
  const heroPath = listPublicImages("/images/pools").find((path) => /\/hero\.[^.]+$/i.test(path));
  const hero = heroPath ? versionedPublicImage(heroPath) : undefined;
  const photos = listPublicImages("/images/pools/gallery")
    .slice(0, 6)
    .map(versionedPublicImage)
    .filter((src) => src !== undefined);

  return (
    <main className="pools-page">
      <InternalHero image={hero} eyebrow={poolsPage.eyebrow} heading={links.pools} language={locale} pagePath={poolsPath} />
      <Breadcrumb language={locale} current={links.pools} className="pools-page__shell" />

      <div className="pools-page__shell pools-page__body">
        <div className="pools-page__overview">
          <p>{poolsPage.description}</p>
          <dl>
            <dt>{poolsPage.hoursLabel}</dt>
            <dd>{poolsPage.hours}</dd>
          </dl>
        </div>

        {photos.length > 0 ? (
          <PhotoLoop photos={photos} labels={poolsPage} />
        ) : (
          <p className="pools-page__photo-pending">{poolsPage.photoPending}</p>
        )}
      </div>
    </main>
  );
}
