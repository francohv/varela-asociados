import { Check } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import VASectionHeading from "./VA-SectionHeading";
import VAButton from "./VA-Button";
import { commonCases } from "../data/VA-content";

export default function VACommonCases() {
  return (
    <section id="casos" className="bg-va-mist py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
          <VASectionHeading
            eyebrow={commonCases.eyebrow}
            title={commonCases.title}
            subtitle={commonCases.subtitle}
          />

          <Reveal delay={100}>
            <div className="rounded-2xl border border-va-cloud bg-white p-7 sm:p-9">
              <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {commonCases.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-b border-va-cloud/70 py-4 last:border-0 sm:[&:nth-last-child(2)]:border-0"
                  >
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-va-blue/10 text-va-blue">
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span className="text-sm leading-snug text-va-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-3 border-t border-va-cloud pt-7 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-va-muted-ink">
                  Si te identificás con alguna, escribinos sin compromiso.
                </p>
                <VAButton href="#contacto" className="sm:flex-shrink-0">
                  Solicitar consulta
                </VAButton>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
