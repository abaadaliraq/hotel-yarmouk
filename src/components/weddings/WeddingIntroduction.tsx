import { SignatureButton } from "@/components/ui/SignatureButton";
import type { Messages } from "@/i18n";
import { WeddingMark } from "./WeddingMark";

export function WeddingIntroduction({ labels, plan, inquiryId }: {
  labels: Messages["weddingPage"]["introduction"];
  plan: string;
  inquiryId: string;
}) {
  return (
    <section className="wedding-intro" aria-labelledby="wedding-intro-title">
      <WeddingMark />
      <h2 id="wedding-intro-title">{labels.heading}</h2>
      {labels.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <div className="wedding-intro__cta">
        <SignatureButton href={`#${inquiryId}`} variant="outline">{plan}</SignatureButton>
      </div>
    </section>
  );
}
