import { PROCESS_STEPS } from '../data/content';
import SectionHeading from './SectionHeading';

export default function Process() {
  return (
    <section className="section section-alt" id="processo">
      <SectionHeading
        eyebrow="Processo"
        title="Como trabalhamos"
        subtitle="Quatro etapas, sem mistério: você sabe o que vai receber, quanto custa e quando fica pronto."
      />
      <ol className="process-grid">
        {PROCESS_STEPS.map((step, index) => (
          <li className="card process-card" key={step.title}>
            <span className="process-number">{String(index + 1).padStart(2, '0')}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
