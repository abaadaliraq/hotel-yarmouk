import type { PolicyDocument } from "@/config/policyContent";
import type { Language } from "@/i18n/routing";
import { Breadcrumb } from "./Breadcrumb";
import "./LegalArticle.css";

export function LegalArticle({ language, title, document }: {
  language: Language;
  title: string;
  document: PolicyDocument;
}) {
  return (
    <main className="legal-page">
      <Breadcrumb language={language} current={title} className="legal-page__shell" />
      <article className="legal-page__shell legal-page__article" aria-labelledby="policy-title">
        <header className="legal-page__heading">
          <svg viewBox="0 0 56 28" width="56" height="28" aria-hidden="true">
            <path d="M1 14h8m38 0h8M15 4v8m4-5v9m4-6v10m5-7v12m5-15v10m4-13v9m4-12v8" />
          </svg>
          <h1 id="policy-title">{title}</h1>
          <p>{document.intro}</p>
        </header>

        {document.sections.map(({ heading, body }) => (
          <section className="legal-page__section" key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
      </article>
    </main>
  );
}
