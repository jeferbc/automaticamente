import { CONTACT_EMAIL } from "../../../../database/layouts/automaticamente/database";

const Footer = () => (
  <footer className="site-footer">
    <div className="container">
      <a className="logo" href="/"><img src="/assets/images/logo/automaticamente.png" alt="Automáticamente, inicio" width="560" height="85" /></a>
      <nav aria-label="Legal">
        <a href="/politica-privacidad">Privacidad</a>
        <a href="/terminos-y-condiciones">Términos y condiciones</a>
        <a href="/politica-cookies">Cookies</a>
      </nav>
      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    </div>
  </footer>
);

export default Footer;
