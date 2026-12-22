import { useMemo, useState } from 'react';
import {
  EXTRAS,
  PROJECT_TYPES,
  SCOPES,
  estimate,
  formatBRL,
  type EstimatorOption,
} from '../data/estimator';
import { whatsappLink } from '../data/site';
import SectionHeading from './SectionHeading';

function OptionGroup({
  legend,
  options,
  selectedId,
  onSelect,
}: {
  legend: string;
  options: EstimatorOption[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <fieldset className="estimator-group">
      <legend>{legend}</legend>
      <div className="estimator-options">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={selectedId === option.id}
            className={`estimator-option${selectedId === option.id ? ' estimator-option-active' : ''}`}
            onClick={() => onSelect(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Estimator() {
  const [projectTypeId, setProjectTypeId] = useState('site');
  const [scopeId, setScopeId] = useState('completo');
  const [extraIds, setExtraIds] = useState<string[]>(['login', 'painel']);

  const projectType = PROJECT_TYPES.find((option) => option.id === projectTypeId) ?? PROJECT_TYPES[0];
  const scope = SCOPES.find((option) => option.id === scopeId) ?? SCOPES[0];
  const selectedExtras = EXTRAS.filter((extra) => extraIds.includes(extra.id));

  const result = useMemo(() => {
    const points =
      projectType.points +
      scope.points +
      selectedExtras.reduce((total, extra) => total + extra.points, 0);
    return estimate(points);
  }, [projectType, scope, selectedExtras]);

  function toggleExtra(id: string) {
    setExtraIds((current) =>
      current.includes(id) ? current.filter((extraId) => extraId !== id) : [...current, id],
    );
  }

  const whatsappMessage = [
    'Olá! Usei o estimador do site da Solvix e quero falar sobre um projeto.',
    `Tipo: ${projectType.label}`,
    `Escopo: ${scope.label}`,
    selectedExtras.length > 0
      ? `Recursos: ${selectedExtras.map((extra) => extra.label).join(', ')}`
      : 'Recursos: nenhum extra selecionado',
    `Estimativa exibida: ${formatBRL(result.minPrice)} a ${formatBRL(result.maxPrice)}, prazo de ${result.weeksLabel}.`,
  ].join('\n');

  return (
    <section className="section section-alt" id="estimador">
      <SectionHeading
        eyebrow="Estimador"
        title="Quanto custa o seu projeto?"
        subtitle="Responda em segundos e veja uma estimativa de investimento e prazo. O valor final é fechado depois da conversa de descoberta, com o escopo entendido por completo."
      />

      <div className="estimator-layout">
        <div className="estimator-form">
          <OptionGroup
            legend="1. O que você quer construir?"
            options={PROJECT_TYPES}
            selectedId={projectTypeId}
            onSelect={setProjectTypeId}
          />
          <OptionGroup
            legend="2. Qual o tamanho do escopo?"
            options={SCOPES}
            selectedId={scopeId}
            onSelect={setScopeId}
          />
          <fieldset className="estimator-group">
            <legend>3. Recursos extras (opcional)</legend>
            <div className="estimator-options">
              {EXTRAS.map((extra) => (
                <button
                  key={extra.id}
                  type="button"
                  aria-pressed={extraIds.includes(extra.id)}
                  className={`estimator-option${extraIds.includes(extra.id) ? ' estimator-option-active' : ''}`}
                  onClick={() => toggleExtra(extra.id)}
                >
                  {extra.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="estimator-result" aria-live="polite">
          <p className="estimator-result-label">Investimento estimado</p>
          <p className="estimator-price">
            {formatBRL(result.minPrice)} <span>–</span> {formatBRL(result.maxPrice)}
          </p>
          <p className="estimator-result-label">Prazo estimado</p>
          <p className="estimator-weeks">{result.weeksLabel}</p>
          <p className="estimator-note">
            Estimativa inicial dentro da faixa de referência da Solvix (R$ 1.500 a R$ 2.000, de
            1 a 3 semanas). Sem compromisso: a proposta fechada vem depois de entendermos o seu
            problema.
          </p>
          <a
            className="btn btn-primary estimator-cta"
            href={whatsappLink(whatsappMessage)}
            target="_blank"
            rel="noreferrer"
          >
            Enviar esta estimativa no WhatsApp
          </a>
        </aside>
      </div>
    </section>
  );
}
