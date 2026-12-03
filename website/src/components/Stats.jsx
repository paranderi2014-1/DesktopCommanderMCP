import { STATS } from '../data/content.js';

export default function Stats() {
  return (
    <section className="stats" aria-label="Datos del producto">
      <div className="shell stats__inner">
        {STATS.map((stat) => (
          <div className="stats__item" key={stat.label}>
            <span className="stats__value">{stat.value}</span>
            <span className="stats__label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
