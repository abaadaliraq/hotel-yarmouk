import { Mail, MapPin, Phone } from "lucide-react";
import { SignatureButton } from "@/components/ui/SignatureButton";
import { hotelContact, nearbyLandmarks } from "@/config/hotelProfile";
import type { Messages } from "@/i18n";

export function HotelLocation({ labels, locale }: {
  labels: Messages["aboutPage"]["location"];
  locale: string;
}) {
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

  return (
    <section className="hotel-location about-page__shell" aria-labelledby="hotel-location-heading">
      <div className="hotel-location__details">
        <h2 id="hotel-location-heading">{labels.heading}</h2>
        <p className="hotel-location__address"><MapPin aria-hidden size={18} strokeWidth={1.4} />{labels.address}</p>
        <dl className="hotel-location__landmarks">
          {nearbyLandmarks.map(({ id, distance }) => (
            <div key={id}>
              <dt>{labels.landmarks[id]}</dt>
              <dd>{number.format(distance)} {labels.km}</dd>
            </div>
          ))}
        </dl>
        <p className="hotel-location__note">{labels.approximate}</p>
        <address className="hotel-location__contact" aria-label={labels.contact}>
          <div>
            <Phone aria-hidden size={16} strokeWidth={1.45} />
            {hotelContact.phones.map(({ label, dial }) => (
              <a href={`tel:${dial}`} key={dial}><bdi dir="ltr">{label}</bdi></a>
            ))}
          </div>
          <div>
            <Mail aria-hidden size={16} strokeWidth={1.45} />
            <a href={`mailto:${hotelContact.email}`}><bdi dir="ltr">{hotelContact.email}</bdi></a>
          </div>
        </address>
      </div>
      <div className="hotel-location__map">
        <iframe
          src={hotelContact.mapEmbed}
          title={labels.mapTitle}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          width="600"
          height="390"
          allowFullScreen
        />
        <SignatureButton variant="outline" size="md" href={hotelContact.directions}>
          {labels.directions}
        </SignatureButton>
      </div>
    </section>
  );
}
