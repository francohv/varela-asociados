import { Linkedin, Instagram, Phone, Mail, MapPin } from "lucide-react";
import Container from "@/components/shared/Container";
import { site, nav } from "../data/VA-content";

export default function VAFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-va-ink text-white">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-3">
              <span className="text-lg font-semibold tracking-tight text-white">
                Varela{" "}
                <span className="font-normal text-va-blue-bright">&amp;</span>{" "}
                Asociados
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-va-muted">
              Asesoramiento legal claro, profesional y enfocado en proteger tus
              intereses. Acompañamos a personas y empresas con soluciones
              jurídicas serias y personalizadas.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.social.linkedin}
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-va-muted transition-colors hover:border-va-blue-bright hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={site.social.instagram}
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-va-muted transition-colors hover:border-va-blue-bright hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navegación */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-eyebrow text-va-muted">
              Secciones
            </h4>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-va-muted transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-eyebrow text-va-muted">
              Contacto
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-va-muted">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0" />
                {site.phoneDisplay}
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0" />
                {site.email}
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                {site.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-va-muted">
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <p className="text-xs text-va-muted">
            Demo conceptual ficticia ·{" "}
            <span className="text-va-muted">
              Diseño y desarrollo por{" "}
              <span className="font-semibold text-white">Prisma Studio</span>
            </span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
