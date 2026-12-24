import { StepData } from "../../../../database/layouts/automaticamente/database";

const Work = () => (
  <section className="section" id="proceso">
    <div className="container">
      <div className="section-head">
        <h2>Cómo funciona</h2>
        <p className="lead">Te guiamos en cada paso, en cuatro fases.</p>
      </div>
      <ol className="steps">
        {StepData.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.desc}</p></li>)}
      </ol>
    </div>
  </section>
);

export default Work;
