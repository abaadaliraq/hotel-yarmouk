import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { hotelContact } from "@/config/hotelProfile";
import { legalPages } from "@/config/legalPages";
import { socialLinks, socialMarks } from "@/config/socialLinks";
import { messages } from "@/i18n";
import { localizedPath, type Language } from "@/i18n/routing";
import "./Footer.css";

export function Footer({ language }: { language: Language }) {
  const labels = messages[language].footer;

  return (
    <footer className="hotel-footer">
      <div className="hotel-footer__shell">
        <div className="hotel-footer__top">
          <address className="hotel-footer__contact" aria-label={labels.contact}>
            <div className="hotel-footer__phones">
              <Phone size={17} strokeWidth={1.45} aria-hidden="true" />
              {hotelContact.phones.map(({ label, dial }) => (
                <a key={dial} href={`tel:${dial}`}><bdi dir="ltr">{label}</bdi></a>
              ))}
            </div>
            <a className="hotel-footer__email" href={`mailto:${hotelContact.email}`}>
              <Mail size={17} strokeWidth={1.45} aria-hidden="true" />
              <bdi dir="ltr">{hotelContact.email}</bdi>
            </a>
          </address>

          <ul className="hotel-footer__social" aria-label={labels.social} role="list">
            {socialLinks.map(({ platform, label, href }) => {
              const mark = (
                <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
                  <path d={socialMarks[platform]} />
                </svg>
              );

              return (
                <li key={platform}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{mark}</a>
                  ) : (
                    <span role="img" aria-label={`${label} · ${labels.socialUnavailable}`} data-unavailable>{mark}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <nav className="hotel-footer__legal" aria-label={labels.legal}>
          <ul role="list">
            {legalPages.map(({ key, path }) => (
              <li key={key}><Link href={localizedPath(language, path)}>{labels.links[key]}</Link></li>
            ))}
          </ul>
        </nav>

        <p className="hotel-footer__credit" lang="en" dir="ltr">
          by <a href="https://www.abaad-aliraq.com/" target="_blank" rel="noopener noreferrer">Abaad Al Iraq</a>
        </p>
      </div>
    </footer>
  );
}
