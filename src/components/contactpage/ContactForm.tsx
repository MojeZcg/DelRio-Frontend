"use client";

import { useIdioma } from "@/i18n/cliente";
import { useState, type FormEvent } from "react";
import { trackContactClick } from "@/components/analytics/TrackedContactLink";
import { whatsapp } from "@/lib/sitio";

/** Arma el mensaje y abre WhatsApp con el área comercial. */
export default function ContactForm() {
  const { t } = useIdioma();
  const [estado, setEstado] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    setEstado(t("Abrimos WhatsApp con tu mensaje listo para enviar."));
    trackContactClick({
      contactType: "whatsapp",
      contactArea: "comercial",
      contactLabel: "contacto_formulario",
    });
    window.open(
      whatsapp(
        `¡Hola! Soy ${d.get("nombre")}.\n\nEmail: ${d.get("email")}\n\nMensaje:\n${d.get("mensaje")}`,
      ),
      "_blank",
      "noopener",
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{t("Dejanos tu mensaje")}</h2>
      <p>{t("Completá el formulario para una atención más personalizada.")}</p>
      <div className="fld">
        <input
          id="nombre"
          name="nombre"
          autoComplete="name"
          placeholder=" "
          required
        />
        <label htmlFor="nombre">{t("Nombre")}</label>
      </div>
      <div className="fld">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder=" "
          required
        />
        <label htmlFor="email">{t("Correo electrónico")}</label>
      </div>
      <div className="fld">
        <textarea id="mensaje" name="mensaje" placeholder=" " required />
        <label htmlFor="mensaje">{t("Contanos cómo podemos ayudarte")}</label>
      </div>
      <button className="btn" type="submit">
        {t("Enviar por WhatsApp")}
      </button>
      <p className="aviso" role="status">
        {estado}
      </p>
    </form>
  );
}
