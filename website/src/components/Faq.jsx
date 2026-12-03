import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import { FAQ_ITEMS } from '../data/content.js';

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section section--rule" id="faq">
      <div className="shell faq">
        <div className="faq__aside">
          <SectionHeading
            index="06"
            label="Preguntas"
            title={
              <>
                Lo esencial,
                <br />
                <em>sin rodeos</em>.
              </>
            }
          />
          <a
            className="faq__more"
            href="https://github.com/wonderwhy-er/DesktopCommanderMCP/blob/main/FAQ.md"
          >
            Ver documentación completa
          </a>
        </div>

        <div className="faq__list">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq__item ${isOpen ? 'is-open' : ''}`} key={item.q}>
                <button
                  type="button"
                  className="faq__question"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{item.q}</span>
                  <span className="faq__sign" aria-hidden="true" />
                </button>
                <div className="faq__answer">
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
