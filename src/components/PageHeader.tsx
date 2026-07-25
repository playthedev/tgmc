import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import WaterField from "@/components/WaterField";

/**
 * Shared masthead. Every page opens with the same living contour field so the
 * hero doesn't read as a one-off showpiece bolted onto a static site.
 */
export default function PageHeader({
  eyebrow,
  title,
  accent,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-rule">
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_78%,transparent)]">
        <WaterField />
      </div>

      <div className="container-grid relative py-16 md:py-24">
        <Reveal variant="mask">
          <p className="label-mono text-accent">{eyebrow}</p>
        </Reveal>

        <SplitText
          as="h1"
          immediate
          delay={0.12}
          text={title}
          accent={accent}
          className="display-lg mt-6 max-w-4xl text-ink"
        />

        {lede && (
          <Reveal delayMs={520}>
            <div className="lede mt-8 max-w-2xl text-grey">{lede}</div>
          </Reveal>
        )}

        {children}
      </div>
    </section>
  );
}
