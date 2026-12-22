/** Conteúdo institucional do site da Solvix. */

export type ServiceCategory = 'Web' | 'Mobile' | 'Sistemas' | 'Automação';

export interface Service {
  title: string;
  category: ServiceCategory;
  description: string;
  deliverables: string[];
}

export const SERVICE_CATEGORIES: Array<'Todos' | ServiceCategory> = [
  'Todos',
  'Web',
  'Mobile',
  'Sistemas',
  'Automação',
];

export const SERVICES: Service[] = [
  {
    title: 'Sites institucionais',
    category: 'Web',
    description:
      'Presença digital profissional para a sua empresa ser encontrada, passar confiança e transformar visita em contato.',
    deliverables: ['Design responsivo', 'Textos e estrutura de páginas', 'Botão direto para o WhatsApp'],
  },
  {
    title: 'Landing pages',
    category: 'Web',
    description:
      'Páginas focadas em uma única ação: captar pedidos, inscrições ou orçamentos para uma campanha, produto ou serviço.',
    deliverables: ['Copy orientada à conversão', 'Formulário de captação', 'Carregamento rápido'],
  },
  {
    title: 'Lojas virtuais',
    category: 'Web',
    description:
      'E-commerce completo para vender online com catálogo organizado, checkout simples e gestão de pedidos sem dor de cabeça.',
    deliverables: ['Catálogo de produtos', 'Pagamentos online', 'Painel de pedidos'],
  },
  {
    title: 'Aplicativos móveis',
    category: 'Mobile',
    description:
      'Apps para Android e iOS pensados para o uso real do seu cliente ou da sua equipe, do protótipo à publicação nas lojas.',
    deliverables: ['Android e iOS', 'Notificações push', 'Publicação nas lojas'],
  },
  {
    title: 'Aplicativos web progressivos (PWA)',
    category: 'Mobile',
    description:
      'Experiência de aplicativo direto do navegador: instala na tela inicial, funciona rápido e dispensa loja de aplicativos.',
    deliverables: ['Instalável no celular', 'Acesso offline ao essencial', 'Atualização automática'],
  },
  {
    title: 'Sistemas sob medida',
    category: 'Sistemas',
    description:
      'Software desenhado para o seu processo — cadastro, agenda, financeiro, estoque — em vez de você se adaptar a uma ferramenta genérica.',
    deliverables: ['Modelagem do seu processo', 'Usuários e permissões', 'Relatórios e exportação'],
  },
  {
    title: 'Painéis e dashboards',
    category: 'Sistemas',
    description:
      'Visão clara dos números do negócio em tempo real, para decidir com dados e não com achismo.',
    deliverables: ['Indicadores em tempo real', 'Gráficos e filtros', 'Acesso seguro por usuário'],
  },
  {
    title: 'APIs e integrações',
    category: 'Sistemas',
    description:
      'Conectamos as ferramentas que você já usa — pagamentos, mensagens, planilhas, ERPs — para os dados fluírem sem retrabalho.',
    deliverables: ['Integração com serviços externos', 'Sincronização de dados', 'Documentação da API'],
  },
  {
    title: 'Automação de processos',
    category: 'Automação',
    description:
      'Tarefas repetitivas viram fluxo automático: avisos, cobranças, relatórios e atendimento inicial rodando sozinhos.',
    deliverables: ['Fluxos automáticos', 'Alertas e lembretes', 'Menos trabalho manual'],
  },
];

export interface ProcessStep {
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Descoberta',
    description:
      'Conversamos sobre o problema, o contexto da empresa e o que precisa mudar. Nada de vender pacote pronto: primeiro entender.',
  },
  {
    title: 'Proposta e planejamento',
    description:
      'Você recebe escopo, investimento e prazo fechados, com as entregas descritas em linguagem clara — sem letra miúda.',
  },
  {
    title: 'Desenvolvimento',
    description:
      'Construímos em ciclos curtos, com você acompanhando a evolução e validando as telas antes da entrega final.',
  },
  {
    title: 'Entrega e suporte',
    description:
      'Publicamos, treinamos quem vai usar e seguimos por perto para ajustes, manutenção e evolução do sistema.',
  },
];

export const MISSION =
  'Tornar tecnologia sob medida acessível para empresas que precisam resolver problemas reais — com software direto, bem construído e sem complexidade desnecessária.';

export interface Value {
  title: string;
  description: string;
}

export const VALUES: Value[] = [
  {
    title: 'Problema primeiro',
    description: 'Tecnologia é meio, não fim. Cada decisão técnica existe para resolver algo concreto do seu negócio.',
  },
  {
    title: 'Clareza total',
    description: 'Escopo, prazo e investimento combinados antes de começar, e comunicação direta durante todo o projeto.',
  },
  {
    title: 'Qualidade sem exagero',
    description: 'Código organizado, testado e fácil de evoluir — sem arquitetura inflada que só encarece a manutenção.',
  },
  {
    title: 'Parceria de longo prazo',
    description: 'Entregar é o começo: acompanhamos o uso real e evoluímos o software junto com a empresa.',
  },
];

export const TECHNOLOGIES: string[] = [
  'React',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'Vite',
  'APIs REST',
  'Git & GitHub',
  'Vercel',
  'React Native',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ: FaqItem[] = [
  {
    question: 'Quanto custa desenvolver um projeto com a Solvix?',
    answer:
      'Trabalhamos com uma faixa de referência de R$ 1.500 a R$ 2.000 para os projetos típicos, com prazo estimado de 1 a 3 semanas. Use o estimador aqui do site para ter uma noção inicial e, na conversa de descoberta, fechamos o valor exato a partir do escopo.',
  },
  {
    question: 'Qual é o prazo de entrega?',
    answer:
      'A maioria dos projetos fica pronta entre 1 e 3 semanas, dependendo do escopo. O prazo é combinado antes do início e você acompanha a evolução durante o desenvolvimento.',
  },
  {
    question: 'Não sei exatamente o que preciso. Vocês ajudam?',
    answer:
      'Sim — é justamente a etapa de descoberta. Você descreve o problema (processo lento, falta de controle, vendas pelo WhatsApp sem organização...) e nós traduzimos isso em uma proposta de software com escopo claro.',
  },
  {
    question: 'Vocês fazem manutenção depois da entrega?',
    answer:
      'Sim. Após a entrega, seguimos com suporte para ajustes, correções e novas funcionalidades, combinados conforme a necessidade da sua empresa.',
  },
  {
    question: 'O sistema fica no meu nome?',
    answer:
      'Sim. Contas, domínio e dados do projeto são seus. Entregamos os acessos e explicamos como tudo funciona, sem deixar a sua empresa refém de ninguém.',
  },
  {
    question: 'Como começo um projeto?',
    answer:
      'Chame no WhatsApp (79) 92003-4793 ou use o formulário de contato aqui do site. A primeira conversa é para entender o problema e indicar o melhor caminho — sem compromisso.',
  },
];
