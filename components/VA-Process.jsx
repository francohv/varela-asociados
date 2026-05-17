import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import VASectionHeading from "./VA-SectionHeading";
import { process } from "../data/VA-content";

export default function VAProcess() {
  return (
    <section id="proceso" className="bg-va-mist py-24 sm:py-32">
      <Container>
        <VASectionHeading
          eyebrow={process.eyebrow}
          title={process.title}
          subtitle={process.subtitle}
          align="center"
        />

        <div className="relative mt-20">
          {/* Línea conectora (desktop) */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-va-cloud lg:block" />

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {process.steps.map((step, i) => (
              <Reveal
                key={step.title}
                delay={i * 110}
                className="relative"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-va-cloud bg-white text-lg font-bold text-va-blue shadow-va-soft">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-6 text-base font-bold tracking-tight text-va-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-va-muted-ink">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
