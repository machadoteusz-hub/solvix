/** Dados centrais do site da Solvix. */

export const WHATSAPP_NUMBER = '5579920034793';
export const WHATSAPP_DISPLAY = '(79) 92003-4793';

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá! Vim pelo site da Solvix e quero falar sobre um projeto de software.';
