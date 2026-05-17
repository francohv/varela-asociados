import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import VASectionHeading from "./VA-SectionHeading";
import VAIcon from "./VA-Icon";
import { whyUs } from "../data/VA-content";

export default function VAWhyUs() {
  return (
    <section id="por-que" className="bg-va-paper py-24 sm:py-32">
      <Container>
        <VASectionHeading
          eyebrow={whyUs.eyebrow}
          title={whyUs.title}
          subtitle={whyUs.subtitle}
        />

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 3) * 90}
              className="group flex gap-5 border-t border-va-cloud pt-7"
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-va-cloud bg-va-mist text-va-blue transition-colors duration-300 group-hover:bg-va-blue group-hover:text-white">
                <VAIcon name={item.icon} className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold tracking-tight text-va-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-va-muted-ink">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
