"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "@/components/shared/Container";
import VAButton from "./VA-Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, nav } from "../data/VA-content";

export default function VANavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-va-cloud/70 bg-white/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between">
        {/* Logo */}
        <a
          href="#inicio"
          aria-label={site.name}
          className="flex items-center gap-3.5"
        >
          <span className="text-[17px] font-semibold tracking-[-0.01em] text-va-ink">
            Varela <span className="font-normal text-va-blue">&amp;</span>{" "}
            Asociados
          </span>
          <span className="hidden h-4 w-px bg-va-cloud sm:block" />
          <span className="hidden text-[10px] font-medium uppercase tracking-eyebrow text-va-muted-ink sm:block">
            Estudio jurídico
          </span>
        </a>

        {/* Nav desktop */}
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-va-muted-ink transition-colors hover:text-va-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <VAButton href="#contacto">Solicitar consulta</VAButton>
        </div>

        {/* Toggle mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-va-ink lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {/* Menú mobile */}
      <div
        className={`lg:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-x-0 top-[72px] origin-top border-b border-va-cloud bg-white/95 backdrop-blur-xl transition-all duration-300 ${
            open ? "scale-y-100 opacity-100" : "scale-y-95 opacity-0"
          }`}
        >
          <Container className="flex flex-col gap-1 py-6">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-va-ink transition-colors hover:bg-va-mist"
              >
                {item.label}
              </a>
            ))}
            <VAButton
              href="#contacto"
              onClick={() => setOpen(false)}
              className="mt-3 w-full"
              size="lg"
            >
              Solicitar consulta
            </VAButton>
          </Container>
        </div>
      </div>
    </header>
  );
}
