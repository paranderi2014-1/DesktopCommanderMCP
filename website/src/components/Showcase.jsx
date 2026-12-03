import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import { DEMO_TABS } from '../data/content.js';

const LINE_CLASS = {
  prompt: 'demo__line demo__line--prompt',
  out: 'demo__line',
  muted: 'demo__line demo__line--muted',
  ok: 'demo__line demo__line--ok',
  diff: 'demo__line demo__line--diff',
  diffAdd: 'demo__line demo__line--add'
};

export default function Showcase() {
  const [active, setActive] = useState(DEMO_TABS[0].id);
  const tab = DEMO_TABS.find((t) => t.id === active) ?? DEMO_TABS[0];

  return (
    <section className="section showcase" id="demostracion">
      <div className="shell showcase__inner">
        <div className="showcase__copy">
          <SectionHeading
            index="03"
            label="Demostración"
            title={
              <>
                Del prompt
                <br />
                al <em>sistema</em>.
              </>
            }
            lede="Mira lo que ocurre cuando la IA deja de describir y empieza a operar. Cada acción es explícita, auditable y reversible."
          />

          <ul className="checklist">
            <li>Salida en vivo, paginada y sin desbordar el contexto.</li>
            <li>Ediciones por bloque que preservan el resto del archivo.</li>
            <li>Documentos y datos procesados en tu propio equipo.</li>
          </ul>
        </div>

        <div className="showcase__panel">
          <div className="demo" role="tabpanel" aria-label={tab.caption}>
            <div className="demo__tabs" role="tablist">
              {DEMO_TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={t.id === active}
                  className={`demo__tab ${t.id === active ? 'is-active' : ''}`}
                  onClick={() => setActive(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="demo__body">
              <div className="demo__bar">
                <span className="demo__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="demo__caption">{tab.caption}</span>
              </div>

              <div className="demo__code" key={tab.id}>
                {tab.lines.map((line, i) => (
                  <p className={LINE_CLASS[line.type]} key={i}>
                    {line.type === 'prompt' && <span className="demo__prompt">›</span>}
                    {line.text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
