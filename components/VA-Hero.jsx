import { ArrowRight } from "lucide-react";
import Container from "@/components/shared/Container";
import VAAurora from "./VA-Aurora";
import VAButton from "./VA-Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, hero } from "../data/VA-content";

export default function VAHero() {
  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-va-ink text-white"
    >
      {/* Capas de fondo */}
      <VAAurora />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-va-blue/15 blur-[140px]" />

      <Container className="relative">
        <div className="flex min-h-[640px] flex-col justify-center py-28 sm:min-h-[720px] lg:min-h-[760px]">
          <div className="max-w-3xl">
            <div
              className="mb-7 inline-flex animate-fade-in items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 backdrop-blur-sm"
              style={{ animationDelay: "0ms" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-va-blue-bright" />
              <span className="text-xs font-medium uppercase tracking-eyebrow text-white/70">
                {hero.eyebrow}
              </span>
            </div>

            <h1
              className="animate-fade-up text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]"
              style={{ animationDelay: "80ms" }}
            >
              {hero.title}
            </h1>

            <p
              className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-white/80"
              style={{ animationDelay: "200ms" }}
            >
              {hero.subtitle}
            </p>

            <div
              className="mt-10 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "320ms" }}
            >
              <VAButton href="#contacto" size="lg" withArrow>
                {hero.primaryCta}
              </VAButton>
              <VAButton
                href="#areas"
                variant="outline-light"
                size="lg"
              >
                {hero.secondaryCta}
              </VAButton>
            </div>
          </div>

          {/* Stats */}
          <div
            className="mt-16 grid max-w-2xl animate-fade-up grid-cols-3 gap-6 border-t border-white/10 pt-8 sm:gap-10"
            style={{ animationDelay: "440ms" }}
          >
            {hero.stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-white/65 sm:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Indicador scroll */}
      <a
        href="#areas"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium uppercase tracking-eyebrow text-va-muted transition-colors hover:text-white lg:flex"
      >
        Conocé más
        <ArrowRight className="h-3.5 w-3.5 rotate-90" />
      </a>
    </section>
  );
}
