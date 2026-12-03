import SectionHeading from './SectionHeading.jsx';
import { Stars } from './Icons.jsx';
import { TESTIMONIALS } from '../data/content.js';

export default function Testimonials() {
  return (
    <section className="section section--rule">
      <div className="shell">
        <SectionHeading
          index="04"
          label="Confianza"
          title={
            <>
              Adoptado por quienes
              <br />
              <em>viven</em> en la terminal.
            </>
          }
        />

        <div className="quotes">
          {TESTIMONIALS.map((item) => (
            <figure className="quote" key={item.author}>
              <Stars />
              <blockquote>“{item.quote}”</blockquote>
              <figcaption>
                <span className="quote__avatar">{item.author.charAt(0)}</span>
                <span>
                  <strong>{item.author}</strong>
                  <em>{item.source}</em>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
