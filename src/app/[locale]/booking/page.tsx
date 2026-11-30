import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { rooms } from "@/config/rooms";
import { messages } from "@/i18n";
import { isLanguage } from "@/i18n/routing";
import { BookingForm } from "./BookingForm";
import "./BookingPage.css";

type BookingProps = PageProps<"/[locale]/booking">;

export async function generateMetadata({ params }: BookingProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const labels = messages[locale].bookingPage;
  return { title: labels.title, description: labels.intro };
}

async function BookingFormWithRoom({ searchParams, language }: {
  searchParams: BookingProps["searchParams"];
  language: keyof typeof messages;
}) {
  const { room } = await searchParams;
  const labels = messages[language];
  const options = rooms.map(({ slug }) => ({ id: slug, name: labels.rooms.types[slug].name }));
  const selected = options.find(({ id }) => id === room);
  return <BookingForm key={selected?.id} labels={labels.bookingPage} options={options} initialRoom={selected?.id} />;
}

export default async function BookingPage({ params, searchParams }: BookingProps) {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  const labels = messages[locale].bookingPage;

  return (
    <main className="booking-page">
      <Breadcrumb language={locale} current={labels.title} className="booking-page__shell" />
      <section className="booking-page__shell booking-page__content" aria-labelledby="booking-title">
        <header className="booking-page__heading">
          <h1 id="booking-title">{labels.title}</h1>
          <p id="booking-intro">{labels.intro}</p>
        </header>
        <Suspense fallback={<p role="status">{labels.loading}</p>}>
          <BookingFormWithRoom searchParams={searchParams} language={locale} />
        </Suspense>
      </section>
    </main>
  );
}
