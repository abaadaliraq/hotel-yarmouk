import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RoomDetails } from "@/components/rooms/RoomDetails";
import { getRoomDetails, rooms } from "@/config/rooms";
import { messages } from "@/i18n";
import { isLanguage, languages } from "@/i18n/routing";

type RoomPageProps = PageProps<"/[locale]/accommodation/[room]">;

export function generateStaticParams() {
  return rooms.map(({ slug }) => ({ room: slug }));
}

async function getPageRoom(params: RoomPageProps["params"]) {
  const { locale, room: slug } = await params;
  if (!isLanguage(locale)) notFound();
  const room = getRoomDetails(locale, slug);
  if (!room) notFound();
  return { locale, room };
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { room } = await getPageRoom(params);
  return { title: room.name, description: room.description };
}

export default function RoomPage(props: RoomPageProps) {
  return (
    <Suspense fallback={<main className="rooms-page" aria-busy="true" />}>
      <RoomPageContent {...props} />
    </Suspense>
  );
}

async function RoomPageContent({ params }: RoomPageProps) {
  const { room, locale } = await getPageRoom(params);
  return <RoomDetails room={room} labels={messages[locale].rooms} language={locale} tag={languages[locale].tag} />;
}
