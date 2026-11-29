import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventPage } from "@/components/weddings/EventPage";
import { messages } from "@/i18n";
import { isLanguage } from "@/i18n/routing";

type MeetingsProps = PageProps<"/[locale]/meetings-conferences">;

export async function generateMetadata({ params }: MeetingsProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const { links, meetingPage } = messages[locale];
  return { title: links.meetings, description: meetingPage.introduction.paragraphs[0] };
}

export default async function MeetingsPage({ params }: MeetingsProps) {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  return <EventPage locale={locale} kind="meetings" />;
}
