import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalArticle } from "@/components/layout/LegalArticle";
import { legalPages } from "@/config/legalPages";
import { policyContent } from "@/config/policyContent";
import { aboutPath, accommodationPath, diningPath, homePath, meetingsPath, navigation, poolsPath, weddingsPath } from "@/config/navigation";
import { messages } from "@/i18n";
import { isLanguage } from "@/i18n/routing";

type SectionProps = PageProps<"/[locale]/[section]">;

export function generateStaticParams() {
  return [...navigation, ...legalPages]
    .filter(({ path }) => path !== homePath && path !== accommodationPath && path !== diningPath && path !== poolsPath && path !== aboutPath && path !== weddingsPath && path !== meetingsPath)
    .map(({ path }) => ({ section: path.slice(1) }));
}

async function getSection(params: SectionProps["params"]) {
  const { locale, section } = await params;
  if (!isLanguage(locale)) notFound();
  const labels = messages[locale];
  const legal = legalPages.find(({ path }) => path === `/${section}`);
  if (legal) {
    return {
      title: labels.footer.links[legal.key],
      status: labels.footer.pending,
      language: locale,
      document: policyContent[locale][legal.key],
    };
  }

  const item = navigation.find(({ path }) => path === `/${section}`);
  if (!item) notFound();
  return { title: labels.links[item.key], status: labels.placeholder };
}

export async function generateMetadata({ params }: SectionProps): Promise<Metadata> {
  const data = await getSection(params);
  const { title } = data;
  if ("document" in data && data.document) return { title, description: data.document.intro };
  return { title, robots: { index: false, follow: true } };
}

export default async function SectionPage({ params }: SectionProps) {
  const data = await getSection(params);
  const { title, status } = data;
  if ("document" in data && data.document) {
    return <LegalArticle language={data.language} title={title} document={data.document} />;
  }
  return (
    <main className="section-placeholder">
      <h1>{title}</h1>
      <p>{status}</p>
    </main>
  );
}
