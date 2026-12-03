import SectionHeading from './SectionHeading.jsx';
import { FEATURES } from '../data/content.js';
import { Icon } from './Icon.jsx';

export default function Features() {
  return (
    <section className="section" id="capacidades">
      <div className="shell">
        <SectionHeading
          index="01"
          label="Capacidades"
          title={
            <>
              Todo tu entorno,
              <br />
              <em>sin intermediarios</em>.
            </>
          }
          lede="Un único servidor MCP reúne terminal, archivos y procesos. Sin plugins, sin scripts paralelos, sin límites de contexto impuestos por el editor."
        />

        <div className="features">
          {FEATURES.map((feature) => (
            <article className="feature" key={feature.title}>
              <span className="feature__icon">
                <Icon name={feature.icon} />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
