"use client";
import { useState } from "react";
import { CONTACT_EMAIL } from "../../../../database/layouts/automaticamente/database";

// No backend yet: this opens the visitor's email app with the message filled in.
// To send to n8n instead, replace the mailto with a fetch() to the webhook.
const Subscribe = () => {
  const [opened, setOpened] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Quiero agendar una auditoría gratuita.\n\nCorreo: ${data.get("email")}\nWhatsApp: ${data.get("phone") || "-"}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Auditoría gratuita")}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <section className="section section--gray" id="contacto">
      <div className="container split">
        <div className="section-head" style={{ marginBottom: 0 }}>
          <h2>Empieza con una auditoría gratuita</h2>
          <p className="lead">Cuéntanos cómo trabajas hoy y te mostramos qué se puede automatizar.</p>
        </div>
        <form className="form" onSubmit={submit}>
          <div className="field">
            <label htmlFor="useremail">Correo empresarial</label>
            <input id="useremail" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="userphone">WhatsApp (opcional)</label>
            <input id="userphone" name="phone" type="tel" autoComplete="tel" />
          </div>
          <button type="submit" className="btn">Agendar auditoría gratuita</button>
          <p className="form-note" role="status">
            {opened ? "Termina el envío en tu aplicación de correo. Si no se abrió, escríbenos a " : "Se abrirá tu correo con el mensaje listo. También puedes escribirnos a "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </form>
      </div>
    </section>
  );
};

export default Subscribe;
