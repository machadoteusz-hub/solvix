import CodeWindow from './components/CodeWindow';
import Contact from './components/Contact';
import Estimator from './components/Estimator';
import Faq from './components/Faq';
import Header from './components/Header';
import Mission from './components/Mission';
import Process from './components/Process';
import Services from './components/Services';
import Technologies from './components/Technologies';
import { DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_DISPLAY, whatsappLink } from './data/site';
import { useReveal } from './hooks/useReveal';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  useReveal();

  return (
    <div className="page">
      <Header theme={theme} onToggleTheme={toggleTheme} />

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

          <CodeWindow />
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
