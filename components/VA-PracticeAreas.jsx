import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import VASectionHeading from "./VA-SectionHeading";
import VAIcon from "./VA-Icon";
import { practiceAreas } from "../data/VA-content";

export default function VAPracticeAreas() {
  return (
    <section id="areas" className="bg-va-paper py-24 sm:py-32">
      <Container>
        <VASectionHeading
          eyebrow={practiceAreas.eyebrow}
          title={practiceAreas.title}
          subtitle={practiceAreas.subtitle}
        />

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-va-cloud bg-va-cloud sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 3) * 90}
              className="group relative bg-white p-8 transition-colors duration-300 hover:bg-va-mist sm:p-9"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-va-ink text-white transition-colors duration-300 group-hover:bg-va-blue">
                <VAIcon name={item.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-lg font-bold tracking-tight text-va-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-va-muted-ink">
                {item.description}
              </p>
              <span className="absolute inset-x-0 bottom-0 h-0.5 w-0 bg-va-blue transition-all duration-500 group-hover:w-full" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
