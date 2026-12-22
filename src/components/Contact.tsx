import { useState, type FormEvent } from 'react';
import { WHATSAPP_DISPLAY, whatsappLink } from '../data/site';
import SectionHeading from './SectionHeading';

const PROJECT_KINDS = [
  'Site institucional',
  'Landing page',
  'Loja virtual',
  'Aplicativo móvel',
  'Sistema sob medida',
  'Automação de processo',
  'Outro / ainda não sei',
];

export default function Contact() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [kind, setKind] = useState(PROJECT_KINDS[0]);
  const [message, setMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      `Olá! Meu nome é ${name.trim()}.`,
      company.trim() ? `Empresa: ${company.trim()}` : null,
      `Quero falar sobre: ${kind}`,
      '',
      message.trim(),
    ].filter((line): line is string => line !== null);
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  }

  return (
    <section className="section" id="contato">
      <SectionHeading
        eyebrow="Contato"
        title="Vamos resolver o seu problema?"
        subtitle="Preencha o formulário e a conversa abre direto no WhatsApp da Solvix, já com a sua mensagem montada. Se preferir, chame direto no número abaixo."
      />

      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Seu nome *</span>
            <input
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Como podemos te chamar?"
              autoComplete="name"
            />
          </label>

          <label className="field">
            <span>Empresa (opcional)</span>
            <input
              type="text"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              placeholder="Nome da sua empresa"
              autoComplete="organization"
            />
          </label>

          <label className="field">
            <span>O que você procura?</span>
            <select value={kind} onChange={(event) => setKind(event.target.value)}>
              {PROJECT_KINDS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Descreva o problema ou a ideia *</span>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ex.: hoje controlo os pedidos em planilha e perco muito tempo conferindo pagamentos..."
            />
          </label>

          <button type="submit" className="btn btn-primary contact-submit">
            Enviar pelo WhatsApp
          </button>
        </form>

        <aside className="contact-card">
          <p className="contact-card-label">WhatsApp oficial</p>
          <p className="contact-number">{WHATSAPP_DISPLAY}</p>
          <p className="contact-card-text">
            É o canal direto com a Solvix para orçamentos, dúvidas e o início do seu projeto.
          </p>
          <a
            className="btn btn-ghost"
            href={whatsappLink('Olá! Vim pelo site da Solvix e quero falar sobre um projeto.')}
            target="_blank"
            rel="noreferrer"
          >
            Abrir conversa agora
          </a>
        </aside>
      </div>
    </section>
  );
}
