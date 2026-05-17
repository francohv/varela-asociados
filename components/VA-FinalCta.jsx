import { MessageCircle, ArrowRight } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, finalCta } from "../data/VA-content";

export default function VAFinalCta() {
  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-va-ink py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-va-blue/20 blur-[150px]" />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          {/* Texto */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-va-blue-bright" />
                <span className="text-xs font-semibold uppercase tracking-eyebrow text-va-blue-bright">
                  {finalCta.eyebrow}
                </span>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <h2 className="mt-6 max-w-xl text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.7rem]">
                {finalCta.title}
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
                {finalCta.text}
              </p>
            </Reveal>
          </div>

          {/* Acciones */}
          <Reveal delay={120}>
            <div className="flex flex-col gap-3 lg:items-end">
              <a
                href="#contacto"
                className="group inline-flex w-full items-center justify-between gap-4 rounded-2xl bg-white px-7 py-5 text-va-ink transition-all duration-300 hover:-translate-y-0.5 sm:w-auto lg:min-w-[320px]"
              >
                <span className="text-left">
                  <span className="block text-sm font-bold">
                    {finalCta.primaryButton}
                  </span>
                  <span className="block text-xs text-va-muted-ink">
                    Respuesta en 24–48 h hábiles
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 flex-shrink-0 text-va-blue transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/10 sm:w-auto lg:min-w-[320px]"
              >
                <MessageCircle className="h-4 w-4 text-va-blue-bright" />
                {finalCta.secondaryButton}
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
