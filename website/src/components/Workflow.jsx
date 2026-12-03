import SectionHeading from './SectionHeading.jsx';
import { WORKFLOW } from '../data/content.js';

export default function Workflow() {
  return (
    <section className="section section--rule" id="flujo">
      <div className="shell">
        <SectionHeading
          index="02"
          label="Flujo de trabajo"
          title={
            <>
              Tres pasos entre el chat
              <br />
              y <em>tu sistema operativo</em>.
            </>
          }
        />

        <div className="workflow">
          {WORKFLOW.map((item) => (
            <article className="workflow__item" key={item.step}>
              <span className="workflow__step">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
