import SectionHeading from './SectionHeading.jsx';
import { PLANS } from '../data/content.js';
import { ArrowRight } from './ArrowRight.jsx';

export default function Plans() {
  return (
    <section className="section section--rule" id="planes">
      <div className="shell">
        <SectionHeading
          index="05"
          label="Planes"
          title={
            <>
              Abierto por defecto.
              <br />
              <em>Respaldado</em> cuando lo necesitas.
            </>
          }
          lede="El producto es de código abierto bajo licencia MIT. Los planes de soporte financian su desarrollo y cubren a los equipos que operan en entornos regulados."
        />

        <div className="plans">
          {PLANS.map((plan) => (
            <article className={`plan ${plan.featured ? 'plan--featured' : ''}`} key={plan.name}>
              {plan.featured && <span className="plan__badge">Recomendado</span>}
              <h3>{plan.name}</h3>
              <p className="plan__price">{plan.price}</p>
              <p className="plan__note">{plan.note}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a
                className={`btn ${plan.featured ? 'btn--gold' : 'btn--outline'} btn--block`}
                href={plan.href}
              >
                {plan.cta} <ArrowRight />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
