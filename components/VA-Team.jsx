import { ShieldCheck } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import VASectionHeading from "./VA-SectionHeading";
import VAImage from "./VA-Image";
import { team } from "../data/VA-content";

export default function VATeam() {
  return (
    <section id="equipo" className="bg-va-paper py-24 sm:py-32">
      <Container>
        <VASectionHeading
          eyebrow={team.eyebrow}
          title={team.title}
          subtitle={team.subtitle}
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {team.members.map((m, i) => (
            <Reveal
              key={m.name}
              delay={i * 120}
              className="group overflow-hidden rounded-2xl border border-va-cloud bg-white transition-all duration-300 hover:shadow-va-card"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="h-64 w-full flex-shrink-0 overflow-hidden sm:h-auto sm:w-44">
                  <VAImage
                    src={m.imageUrl}
                    alt={m.imageAlt}
                    fallbackLabel={m.name}
                    className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                  />
                </div>
                <div className="flex flex-col p-7">
                  <h3 className="text-lg font-bold tracking-tight text-va-ink">
                    {m.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-va-blue">
                    {m.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-va-muted-ink">
                    {m.bio}
                  </p>
                  <p className="mt-auto flex items-center gap-2 pt-5 text-xs font-medium uppercase tracking-eyebrow text-va-muted-ink">
                    <ShieldCheck className="h-3.5 w-3.5 text-va-blue" />
                    {m.credential}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
