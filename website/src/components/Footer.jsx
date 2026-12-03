import { Mark } from './Icons.jsx';
import { FOOTER_COLUMNS } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__top">
        <div className="footer__brand">
          <a className="nav__brand" href="#top">
            <Mark size={30} />
            <span className="nav__wordmark">
              Desktop <em>Commander</em>
            </span>
          </a>
          <p>
            La capa de mando entre los asistentes de IA y el sistema operativo de tu equipo.
          </p>
          <span className="footer__status">
            <i /> Todos los sistemas operativos
          </span>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div className="footer__column" key={column.title}>
            <h4>{column.title}</h4>
            {column.links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="shell footer__bottom">
        <span>© 2026 Desktop Commander · Licencia MIT</span>
        <span>Construido sobre Model Context Protocol</span>
      </div>
    </footer>
  );
}
