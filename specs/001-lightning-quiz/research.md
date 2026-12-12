# Research: Quiz Relâmpago

Não ficaram NEEDS CLARIFICATION por resolver. Decisões tomadas:

## Framework de UI
- **Decision**: React (pedido pelo utilizador).
- **Rationale**: Pedido explícito; adequado a um ecrã que muda com o estado.
- **Alternatives considered**: JavaScript puro (mais simples, mas fora do pedido).

## Ferramenta de build
- **Decision**: Vite.
- **Rationale**: Configuração mínima, arranque rápido, template React oficial.
- **Alternatives considered**: Create React App (descontinuado); Next.js (SSR e routing desnecessários).

## Linguagem
- **Decision**: JavaScript, sem TypeScript.
- **Rationale**: App pequena; menos configuração e ficheiros (princípio III).
- **Alternatives considered**: TypeScript (útil em apps maiores; upgrade possível depois).

## Estado
- **Decision**: `useState` em `App.jsx`; sem Redux/Context.
- **Rationale**: Estado pequeno (ecrã, perguntas da ronda, índice, pontos).
- **Alternatives considered**: Context, Zustand, Redux (complexidade sem ganho).

## Estilo
- **Decision**: Um ficheiro CSS simples, mobile-first, com `flex`/`grid` e unidades relativas.
- **Rationale**: Cumpre o princípio II sem dependências.
- **Alternatives considered**: Tailwind, CSS-in-JS (dependências extra).

## Temporizador
- **Decision**: `setInterval` de 1 s dentro de `QuestionScreen`, reiniciado por `key` a cada pergunta.
- **Rationale**: Simples e fácil de testar com timers falsos.
- **Alternatives considered**: Hook/biblioteca de timer (abstração desnecessária).

## Testes
- **Decision**: Vitest + React Testing Library.
- **Rationale**: Integra com Vite sem configuração extra.
- **Alternatives considered**: Jest (mais configuração); Playwright (excessivo para esta fase).
