import { ECOSYSTEM } from '../data/content.js';

export default function LogoStrip() {
  const items = [...ECOSYSTEM, ...ECOSYSTEM];

  return (
    <section className="strip" aria-label="Compatible con">
      <div className="shell strip__inner">
        <span className="strip__label">Funciona con</span>
        <div className="strip__marquee">
          <div className="strip__track">
            {items.map((name, i) => (
              <span className="strip__item" key={`${name}-${i}`}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
