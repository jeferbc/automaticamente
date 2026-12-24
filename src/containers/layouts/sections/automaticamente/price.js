import { PlanData } from "../../../../database/layouts/automaticamente/database";

const Price = () => (
  <section className="section section--gray" id="precios">
    <div className="container">
      <div className="section-head">
        <h2>Nuestros planes</h2>
        <p className="lead">Planes flexibles adaptados a tu nivel de automatización.</p>
      </div>
      <div className="plans">
        {PlanData.map((plan) => (
          <article key={plan.name} className={`plan${plan.featured ? " plan--featured" : ""}`}>
            <div className="plan-name"><h3>{plan.name}</h3>{plan.featured && <span className="tag">Más popular</span>}</div>
            <p className="price"><strong>${plan.price}</strong> /mes</p>
            <ul>{plan.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className={`btn${plan.featured ? "" : " btn--secondary"}`} href="#contacto">{plan.cta}</a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Price;
