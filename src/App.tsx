import Contact from './components/Contact';
import Estimator from './components/Estimator';
import Faq from './components/Faq';
import Mission from './components/Mission';
import Process from './components/Process';
import Services from './components/Services';
import Technologies from './components/Technologies';
import { DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_DISPLAY, whatsappLink } from './data/site';

export default function App() {
  return (
    <div className="page">
      <header className="site-header">
        <a className="logo" href="#inicio" aria-label="Solvix — início">
          SOLVIX
        </a>
        <a
          className="btn btn-primary btn-small"
          href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noreferrer"
        >
          Falar no WhatsApp
        </a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">Solvix — Tecnologia &amp; Software</p>
            <h1>
              Software que <span className="accent">resolve o problema</span>.
            </h1>
            <p className="hero-subtitle">
              Desenvolvemos sites, sistemas, aplicativos e automações sob medida para a sua
              empresa sair do improviso e trabalhar com tecnologia de verdade — sem
              complicação e sem enrolação.
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noreferrer"
              >
                Começar um projeto
              </a>
              <a className="btn btn-ghost" href="#servicos">
                Ver serviços
              </a>
            </div>
          </div>

          <div className="code-window" aria-hidden="true">
            <div className="code-window-bar">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
              <span className="code-window-title">solvix.ts</span>
            </div>
            <pre className="code-body">
              <code>
                <span className="tok-keyword">const</span> problema ={' '}
                <span className="tok-string">'processo manual e lento'</span>;{'\n'}
                <span className="tok-keyword">const</span> solucao = solvix.
                <span className="tok-fn">desenvolver</span>({'{'}){'\n'}
                {'  '}sobMedida: <span className="tok-keyword">true</span>,{'\n'}
                {'  '}foco: <span className="tok-string">'resultado'</span>,{'\n'}
                {'}'});{'\n\n'}
                solucao.<span className="tok-fn">entregar</span>();{' '}
                <span className="tok-comment">{'// problema resolvido'}</span>
              </code>
            </pre>
          </div>
        </section>

        <Services />
        <Process />
        <Mission />
        <Technologies />
        <Estimator />
        <Faq />
        <Contact />
      </main>

      <footer className="site-footer">
        <span className="logo logo-footer">SOLVIX</span>
        <p>
          Tecnologia &amp; Software · WhatsApp{' '}
          <a href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noreferrer">
            {WHATSAPP_DISPLAY}
          </a>
        </p>
      </footer>
    </div>
  );
}
