import { Check } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import VASectionHeading from "./VA-SectionHeading";
import VAImage from "./VA-Image";
import { about } from "../data/VA-content";

export default function VAAbout() {
  return (
    <section id="estudio" className="bg-va-mist py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Imagen */}
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-24 w-24 rounded-tl-3xl border-l-2 border-t-2 border-va-blue/40" />
              <div className="overflow-hidden rounded-2xl shadow-va-card">
                <VAImage
                  src={about.imageUrl}
                  alt={about.imageAlt}
                  className="h-[420px] w-full object-cover sm:h-[520px]"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden rounded-xl bg-va-ink px-6 py-5 text-white shadow-va-card sm:block">
                <div className="text-2xl font-bold">+20</div>
                <div className="text-xs text-va-muted">años de trayectoria</div>
              </div>
            </div>
          </Reveal>

          {/* Texto */}
          <div className="order-1 lg:order-2">
            <VASectionHeading
              eyebrow={about.eyebrow}
              title={about.title}
            />
            <div className="mt-7 space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 100}>
                  <p className="text-base leading-relaxed text-va-muted-ink sm:text-lg">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <ul className="mt-9 space-y-4">
                {about.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-va-blue/10 text-va-blue">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span className="text-sm font-medium text-va-ink sm:text-base">
                      {h}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
