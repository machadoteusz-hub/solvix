import { MISSION, VALUES } from '../data/content';
import SectionHeading from './SectionHeading';

export default function Mission() {
  return (
    <section className="section" id="sobre">
      <SectionHeading eyebrow="Sobre a Solvix" title="Missão e valores" />
      <p className="mission-text">{MISSION}</p>
      <div className="card-grid card-grid-4">
        {VALUES.map((value) => (
          <article className="card" key={value.title}>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
