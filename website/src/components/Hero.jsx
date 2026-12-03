import InstallCommand from './InstallCommand.jsx';
import { ArrowRight } from './ArrowRight.jsx';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="shell hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="eyebrow__dot" /> MCP · Terminal + Sistema de archivos
          </p>

          <h1 className="hero__title">
            Tu IA, con el control
            <br />
            de tu <em>máquina</em>.
          </h1>

          <p className="hero__lede">
            Desktop Commander conecta Claude, ChatGPT y Cursor con tu terminal y tus archivos.
            Ejecuta comandos, edita código y opera procesos reales sin salir del chat.
          </p>

          <div className="hero__cta">
            <a className="btn btn--gold" href="#empezar">
              Comenzar ahora <ArrowRight />
            </a>
            <a className="btn btn--outline" href="#demostracion">
              Ver demostración
            </a>
          </div>

          <div className="hero__meta">
            <span>v0.3.4</span>
            <span className="hero__meta-sep" />
            <span>Licencia MIT</span>
            <span className="hero__meta-sep" />
            <span>macOS · Windows · Linux</span>
          </div>
        </div>

        <div className="hero__stage">
          <div className="terminal">
            <div className="terminal__bar">
              <span className="terminal__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="terminal__title">desktop-commander — zsh</span>
              <span className="terminal__badge">en vivo</span>
            </div>

            <div className="terminal__body">
              <p className="term-line">
                <span className="term-prompt">$</span> npx @wonderwhy-er/desktop-commander
              </p>
              <p className="term-line term-ok">✓ Servidor MCP registrado</p>
              <p className="term-line term-muted">  cliente · Claude Desktop  ·  transporte · stdio</p>

              <p className="term-line term-gap">
                <span className="term-tag">read_file</span> ~/proyectos/api/server.ts
              </p>
              <p className="term-line term-muted">  412 líneas · 14 KB · utf-8</p>

              <p className="term-line term-gap">
                <span className="term-tag">edit_block</span> src/auth/session.ts
              </p>
              <p className="term-line term-diff">- const ttl = 60 * 60</p>
              <p className="term-line term-add">+ const ttl = 60 * 60 * 24</p>

              <p className="term-line term-gap">
                <span className="term-tag">start_process</span> npm run dev
              </p>
              <p className="term-line term-ok">✓ ready in 312 ms</p>
              <p className="term-line term-muted">  http://localhost:3000 · sesión #a41f</p>

              <p className="term-line term-caret">
                <span className="term-prompt">$</span> <span className="caret" />
              </p>
            </div>
          </div>

          <div className="hero__chip">
            <span className="hero__chip-dot" />
            <div>
              <strong>Sesión activa</strong>
              <span>24 herramientas disponibles</span>
            </div>
          </div>
        </div>
      </div>

      <div className="shell hero__install">
        <span className="hero__install-label">Instalación en un comando</span>
        <InstallCommand />
      </div>
    </section>
  );
}
