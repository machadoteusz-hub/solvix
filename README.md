# SOLVIX — Tecnologia & Software

Site institucional da **Solvix**, empresa de desenvolvimento de software com um
posicionamento simples: **software que resolve o problema**.

A Solvix desenvolve sites, sistemas, aplicativos e automações sob medida para
empresas que querem sair do improviso — planilhas soltas, processos manuais,
ferramentas que não conversam entre si — e trabalhar com tecnologia pensada
para a realidade delas.

## O que tem neste site

- **Hero** com a proposta da empresa e janela de código animada;
- **Serviços**: 9 frentes de desenvolvimento de software, com filtro por
  categoria (Web, Mobile, Sistemas e Automação);
- **Processo de trabalho** em 4 etapas, da descoberta à entrega;
- **Missão e valores** da Solvix;
- **Tecnologias** utilizadas nos projetos;
- **Estimador interativo** de investimento e prazo;
- **Perguntas frequentes (FAQ)**;
- **Contato** direto pelo WhatsApp, com formulário que monta a mensagem e abre
  a conversa;
- **Tema escuro/claro** com alternância manual, visual predominantemente
  preto com contrastes fortes;
- **Menu hambúrguer** e layout responsivo para celular, tablet e desktop;
- **Animações de código** e de entrada das seções, no padrão das landing pages
  de grandes empresas de tecnologia.

## Estimador de investimento

O estimador do site trabalha com a faixa de referência definida pela Solvix:

- **Investimento estimado:** entre **R$ 1.500 e R$ 2.000**;
- **Prazo estimado:** entre **1 e 3 semanas**.

Qualquer combinação de respostas do estimador permanece dentro dessa faixa. O
valor final de cada projeto é fechado após a conversa de descoberta, quando o
escopo é entendido por completo.

## Stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) como ferramenta de build e servidor de desenvolvimento
- CSS próprio, sem framework de UI — variáveis CSS para os temas escuro/claro
- Sem backend: o contato acontece pelo WhatsApp e o tema escolhido fica salvo
  no navegador (`localStorage`)

## Como rodar

Pré-requisitos: [Node.js](https://nodejs.org/) 18 ou superior e npm.

```bash
# instalar as dependências
npm install

# ambiente de desenvolvimento (http://localhost:5173)
npm run dev

# build de produção (gera a pasta dist/)
npm run build

# pré-visualizar o build de produção
npm run preview
```

## Estrutura do projeto

```
solvix/
├── index.html              # página base (pt-BR, metadados)
├── package.json            # scripts e dependências
├── vite.config.ts          # configuração do Vite
├── tsconfig.json           # configuração do TypeScript
└── src/
    ├── main.tsx            # ponto de entrada do React
    ├── App.tsx             # composição das seções da página
    ├── styles.css          # estilos e temas (escuro/claro)
    ├── data/
    │   ├── site.ts         # contato (WhatsApp) e links
    │   └── content.ts      # serviços, processo, valores, FAQ etc.
    ├── components/         # Header, CodeWindow, Services, Process,
    │                       # Mission, Technologies, Estimator, Faq, Contact
    └── hooks/              # useTheme (escuro/claro) e useReveal (animações)
```

## Organização do repositório

O site foi construído em branches empilhadas, cada uma entrando na `main` por
pull request, na ordem:

1. `main` — estrutura do projeto, hero e este README;
2. `feature/landing-servicos` — serviços com filtro, processo, missão e
   valores, tecnologias e FAQ;
3. `feature/estimador-contato` — estimador interativo e contato via WhatsApp;
4. `feature/temas-animacoes` — tema escuro/claro, menu hambúrguer, animações
   de código e polimento responsivo.

## Contato

O canal oficial de contato da Solvix é o WhatsApp:

- **WhatsApp:** [(79) 92003-4793](https://wa.me/5579920034793)

É por ele que chegam os pedidos de orçamento e o início de cada projeto.

## Roadmap

- Publicação em domínio próprio;
- Página de cases com projetos entregues;
- Blog técnico com bastidores de desenvolvimento.

## Licença

Código publicado para fins de portfólio. Todos os direitos reservados à
Solvix — o uso, a cópia ou a redistribuição deste código requerem autorização
prévia.
