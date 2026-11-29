import Link from "next/link";
import { homePath } from "@/config/navigation";
import { messages } from "@/i18n";
import { localizedPath, type Language } from "@/i18n/routing";
import "./Breadcrumb.css";

export function Breadcrumb({ language, current, className }: {
  language: Language;
  current: string;
  className: string;
}) {
  const labels = messages[language];

  return (
    <nav className={`page-breadcrumb ${className}`} aria-label={labels.aboutPage.breadcrumb}>
      <ol>
        <li><Link href={localizedPath(language, homePath)}>{labels.links.home}</Link></li>
        <li aria-current="page"><span aria-hidden="true">/</span>{current}</li>
      </ol>
    </nav>
  );
}
