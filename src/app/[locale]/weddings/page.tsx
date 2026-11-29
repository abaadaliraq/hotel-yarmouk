import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventPage } from "@/components/weddings/EventPage";
import { messages } from "@/i18n";
import { isLanguage } from "@/i18n/routing";

type WeddingsProps = PageProps<"/[locale]/weddings">;

export async function generateMetadata({ params }: WeddingsProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const { links, weddingPage } = messages[locale];
  return { title: links.weddings, description: weddingPage.introduction.paragraphs[0] };
}

export default async function WeddingsPage({ params }: WeddingsProps) {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  return <EventPage locale={locale} kind="weddings" />;
}
