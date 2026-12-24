import { ChatData } from "../../../../database/layouts/automaticamente/database";

const Banner = () => (
  <section className="hero" id="home">
    <div className="container split">
      <div className="hero-copy">
        <h1>Automatizamos tu negocio</h1>
        <p className="lead">Olvídate de los cuellos de botella. Resolvemos tus problemas de tiempo y procesos para que te enfoques en crecer.</p>
        <a className="btn" href="#contacto">Agendar consulta gratuita</a>
      </div>
      <figure className="chat">
        <figcaption>Ejemplo de conversación por WhatsApp</figcaption>
        {ChatData.map((m) => <p key={m.text} className={`from-${m.from}`}>{m.text}</p>)}
      </figure>
    </div>
  </section>
);

export default Banner;
