import { FaqData } from "../../../../database/layouts/automaticamente/database";

const Faq = () => (
  <section className="section" id="faq">
    <div className="container">
      <div className="section-head"><h2>Preguntas frecuentes</h2></div>
      <div className="faq">
        {FaqData.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}
      </div>
    </div>
  </section>
);

export default Faq;
