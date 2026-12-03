import InstallCommand from './InstallCommand.jsx';
import { ArrowRight } from './ArrowRight.jsx';

export default function FinalCta() {
  return (
    <section className="cta" id="empezar">
      <div className="cta__glow" aria-hidden="true" />
      <div className="shell cta__inner">
        <p className="eyebrow eyebrow--center">
          <span className="eyebrow__dot" /> Empieza en menos de un minuto
        </p>

        <h2 className="cta__title">
          Listo para tomar
          <br />
          el <em>mando</em>.
        </h2>

        <p className="cta__lede">
          Sin tarjeta, sin créditos de API y sin instalar nada más. Solo tu cliente de IA y tu
          máquina.
        </p>

        <div className="cta__install">
          <InstallCommand variant="light" />
        </div>

        <div className="cta__links">
          <a
            className="btn btn--outline"
            href="https://github.com/wonderwhy-er/DesktopCommanderMCP"
          >
            Documentación <ArrowRight />
          </a>
          <a className="cta__contact" id="contacto" href="https://discord.gg/kQ27sNnZr7">
            ¿Equipo o empresa? Hablemos <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
