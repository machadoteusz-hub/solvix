/**
 * Estimador de investimento e prazo da Solvix.
 *
 * Faixa de referência definida pela empresa:
 * - investimento estimado entre R$ 1.500 e R$ 2.000;
 * - prazo estimado entre 1 e 3 semanas.
 *
 * Qualquer combinação de respostas permanece dentro dessa faixa:
 * a pontuação máxima leva a R$ 1.800–1.950 em 3 semanas e a mínima,
 * a R$ 1.500–1.650 em 1–2 semanas.
 */

export interface EstimatorOption {
  id: string;
  label: string;
  points: number;
}

export const PROJECT_TYPES: EstimatorOption[] = [
  { id: 'landing-page', label: 'Landing page', points: 0 },
  { id: 'site', label: 'Site institucional', points: 1 },
  { id: 'automacao', label: 'Automação de processo', points: 2 },
  { id: 'loja', label: 'Loja virtual', points: 3 },
  { id: 'aplicativo', label: 'Aplicativo móvel', points: 3 },
  { id: 'sistema', label: 'Sistema sob medida', points: 3 },
];

export const SCOPES: EstimatorOption[] = [
  { id: 'essencial', label: 'Essencial — o básico bem feito', points: 0 },
  { id: 'completo', label: 'Completo — com as principais funcionalidades', points: 2 },
  { id: 'avancado', label: 'Avançado — recursos extras e refinamentos', points: 4 },
];

export const EXTRAS: EstimatorOption[] = [
  { id: 'login', label: 'Área de login para usuários', points: 1 },
  { id: 'pagamentos', label: 'Pagamentos online', points: 1 },
  { id: 'painel', label: 'Painel administrativo', points: 1 },
  { id: 'integracoes', label: 'Integrações com outras ferramentas', points: 1 },
  { id: 'notificacoes', label: 'Notificações automáticas', points: 1 },
];

export interface Estimate {
  minPrice: number;
  maxPrice: number;
  weeksLabel: string;
}

const BASE_PRICE = 1500;
const PRICE_RANGE_WIDTH = 150;
const PRICE_PER_POINT = 25;

export function estimate(points: number): Estimate {
  const rawMin = BASE_PRICE + points * PRICE_PER_POINT;
  const minPrice = Math.floor(rawMin / 50) * 50;
  const maxPrice = minPrice + PRICE_RANGE_WIDTH;

  let weeksLabel: string;
  if (points <= 2) {
    weeksLabel = '1–2 semanas';
  } else if (points <= 7) {
    weeksLabel = '2–3 semanas';
  } else {
    weeksLabel = '3 semanas';
  }

  return { minPrice, maxPrice, weeksLabel };
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
}
