import { useState } from 'react';
import { SERVICE_CATEGORIES, SERVICES, type ServiceCategory } from '../data/content';
import SectionHeading from './SectionHeading';

type Filter = 'Todos' | ServiceCategory;

export default function Services() {
  const [filter, setFilter] = useState<Filter>('Todos');
  const visible = SERVICES.filter((service) => filter === 'Todos' || service.category === filter);

  return (
    <section className="section" id="servicos">
      <SectionHeading
        eyebrow="Serviços"
        title="O que a Solvix constrói"
        subtitle="Nove frentes de desenvolvimento de software. Filtre pela categoria que faz sentido para o seu momento."
      />

      <div className="filter-bar" role="tablist" aria-label="Filtrar serviços por categoria">
        {SERVICE_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={filter === category}
            className={`filter-chip${filter === category ? ' filter-chip-active' : ''}`}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {visible.map((service) => (
          <article className="card service-card" key={service.title}>
            <span className="service-category">{service.category}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul className="deliverables">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
