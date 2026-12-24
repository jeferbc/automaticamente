"use client";
import { useState } from "react";
import { MENUITEMS } from "../../constant/menu";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container">
        <a className="logo" href="/">
          <img src="/assets/images/logo/automaticamente.png" alt="Automáticamente, inicio" width="560" height="85" />
        </a>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? "Cerrar" : "Menú"}
        </button>
        <nav id="site-nav" aria-label="Principal" className={`site-nav${open ? " is-open" : ""}`}>
          {MENUITEMS.map((item) => (
            <a key={item.path} href={item.path} onClick={close}>{item.title}</a>
          ))}
          <a className="btn" href="/#contacto" onClick={close}>Consulta gratuita</a>
        </nav>
      </div>
    </header>
  );
}
