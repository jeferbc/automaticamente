import { FeatureData } from "../../../../database/layouts/automaticamente/database";

const Feature = () => (
  <section className="section section--gray" id="servicios">
    <div className="container">
      <div className="section-head">
        <h2>Soluciones simples para negocios reales</h2>
        <p className="lead">Transformamos los procesos que te quitan tiempo en flujos de trabajo eficientes.</p>
      </div>
      <div className="services">
        {FeatureData.map((item) => (
          <article key={item.title}><h3>{item.title}</h3><p>{item.desc}</p></article>
        ))}
      </div>
    </div>
  </section>
);

export default Feature;
