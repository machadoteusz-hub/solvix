import { TECHNOLOGIES } from '../data/content';
import SectionHeading from './SectionHeading';

export default function Technologies() {
  return (
    <section className="section section-alt" id="tecnologias">
      <SectionHeading
        eyebrow="Tecnologias"
        title="Ferramentas que dominamos"
        subtitle="Stack moderna e amplamente adotada — o que significa manutenção fácil e evolução sem ficar preso a tecnologia obscura."
      />
      <ul className="tech-list">
        {TECHNOLOGIES.map((tech) => (
          <li className="tech-chip" key={tech}>
            {tech}
          </li>
        ))}
      </ul>
    </section>
  );
}
