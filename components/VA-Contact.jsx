"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import VASectionHeading from "./VA-SectionHeading";
import VAButton from "./VA-Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, contact } from "../data/VA-content";

const initialForm = { name: "", email: "", phone: "", message: "" };

export default function VAContact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success

  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Ingresá tu nombre.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Ingresá un email válido.";
    if (!form.message.trim()) e.message = "Contanos brevemente tu situación.";
    return e;
  };

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("sending");
    // --- INTEGRACIÓN BACKEND ---
    // Acá conectarías el envío real (Formspree, EmailJS, API route, etc.).
    // Demo: simulamos el envío exitoso.
    setTimeout(() => {
      setStatus("success");
      setForm(initialForm);
    }, 1100);
  };

  const fieldBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-va-ink placeholder:text-va-muted-ink/60 transition-colors focus:outline-none focus:ring-2 focus:ring-va-blue/30";

  const contactItems = [
    { icon: Phone, label: "Teléfono", value: site.phoneDisplay },
    { icon: Mail, label: "Email", value: site.email },
    { icon: MapPin, label: "Dirección", value: site.address },
    { icon: Clock, label: "Horarios", value: site.hours },
  ];

  return (
    <section id="contacto" className="bg-va-mist py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Columna info */}
          <div>
            <VASectionHeading
              eyebrow={contact.eyebrow}
              title={contact.title}
              subtitle={contact.subtitle}
            />

            <div className="mt-12 space-y-5">
              {contactItems.map((c) => (
                <Reveal key={c.label} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-va-cloud bg-white text-va-blue">
                    <c.icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-eyebrow text-va-muted-ink">
                      {c.label}
                    </div>
                    <div className="mt-1 text-sm font-medium text-va-ink sm:text-base">
                      {c.value}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-va-muted-ink transition-colors hover:text-va-blue"
              >
                <MessageCircle className="h-4 w-4 text-va-blue" />
                ¿Preferís una respuesta inmediata? Escribinos por WhatsApp
              </a>
            </Reveal>
          </div>

          {/* Columna formulario */}
          <Reveal delay={100}>
            <div className="rounded-3xl border border-va-cloud bg-white p-7 shadow-va-soft sm:p-10">
              {status === "success" ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-va-blue/10 text-va-blue">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-va-ink">
                    Consulta enviada
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-va-muted-ink">
                    Gracias por contactarte con Varela &amp; Asociados. Te
                    responderemos a la brevedad con la mayor reserva.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-7 text-sm font-semibold text-va-blue hover:text-va-blue-bright"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold text-va-ink"
                    >
                      Nombre y apellido
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className={`${fieldBase} ${
                        errors.name
                          ? "border-red-400"
                          : "border-va-cloud"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-va-ink"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="tu@email.com"
                        className={`${fieldBase} ${
                          errors.email
                            ? "border-red-400"
                            : "border-va-cloud"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-semibold text-va-ink"
                      >
                        Teléfono{" "}
                        <span className="font-normal text-va-muted-ink">
                          (opcional)
                        </span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+54 11 ..."
                        className={`${fieldBase} border-va-cloud`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-semibold text-va-ink"
                    >
                      Contanos tu situación
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describí brevemente tu consulta..."
                      className={`${fieldBase} resize-none ${
                        errors.message
                          ? "border-red-400"
                          : "border-va-cloud"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-va-blue px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-va-blue-bright disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      "Enviar consulta"
                    )}
                  </button>

                  <p className="text-center text-xs leading-relaxed text-va-muted-ink">
                    {contact.formNote}
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
