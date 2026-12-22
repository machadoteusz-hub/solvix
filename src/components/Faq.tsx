import { useState } from 'react';
import { FAQ } from '../data/content';
import SectionHeading from './SectionHeading';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section" id="faq">
      <SectionHeading
        eyebrow="Perguntas frequentes"
        title="Dúvidas comuns"
        subtitle="Não achou a sua? Chame no WhatsApp que a gente responde."
      />
      <div className="faq-list">
        {FAQ.map((item, index) => {
          const open = openIndex === index;
          return (
            <div className={`faq-item${open ? ' faq-item-open' : ''}`} key={item.question}>
              <button
                type="button"
                className="faq-question"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  {open ? '−' : '+'}
                </span>
              </button>
              {open ? <p className="faq-answer">{item.answer}</p> : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
