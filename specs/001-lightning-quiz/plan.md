# Implementation Plan: Quiz Relâmpago

**Branch**: `001-lightning-quiz` | **Date**: 2026-12-12 | **Spec**: [spec.md](./spec.md)

## Summary

Web app de uma só página em React onde o jogador faz uma ronda de 10 perguntas de tecnologia e
programação, 15 s por pergunta, vê a resposta certa quando erra e termina com a pontuação. Tudo corre
no browser: perguntas num ficheiro local, estado em memória, sem backend nem persistência.

## Technical Context

**Language/Version**: JavaScript (ES2022), React (última versão estável)

**Primary Dependencies**: React, React DOM; Vite como ferramenta de build/dev

**Storage**: N/A (nada é guardado entre sessões)

**Testing**: Vitest + React Testing Library

**Target Platform**: Browsers modernos (telemóvel, tablet, desktop)

**Project Type**: web-app (frontend estático)

**Performance Goals**: Transição entre perguntas instantânea; contador atualizado a 1 s

**Constraints**: Utilizável de 320 px a 1920 px sem scroll horizontal; sem backend

**Scale/Scope**: 3 ecrãs (início, pergunta, resultado); cerca de 20 perguntas no conjunto

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Verificação | Estado |
|-----------|-------------|--------|
| I. Código simples e legível | 3 componentes pequenos + 1 módulo de funções puras; JavaScript sem camadas extra | Passa |
| II. Design responsivo | CSS mobile-first com layout fluido; verificação a 320 px e a 1280 px no quickstart | Passa |
| III. Sem over-engineering | Sem router, sem biblioteca de estado, sem backend, sem TypeScript; só `useState`/`useEffect` | Passa |

Reavaliado após o desenho (Fase 1): sem alterações, sem violações. Complexity Tracking não aplicável.

## Project Structure

### Documentation (this feature)

```text
specs/001-lightning-quiz/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── tasks.md             # criado por /speckit-tasks
```

Sem `contracts/`: a app não expõe API nem interfaces externas.

### Source Code (repository root)

```text
index.html
package.json
vite.config.js
src/
├── main.jsx
├── App.jsx               # estado da ronda e escolha do ecrã
├── round.js              # funções puras: baralhar, escolher perguntas, contar pontos
├── components/
│   ├── StartScreen.jsx
│   ├── QuestionScreen.jsx  # pergunta, opções, contador, feedback, botão "Seguinte"
│   └── ResultScreen.jsx
├── data/
│   └── questions.js      # conjunto fixo de perguntas
└── styles.css            # mobile-first
tests/
├── round.test.js
└── App.test.jsx
```

**Structure Decision**: projeto único de frontend na raiz, sem separação frontend/backend, porque
não há servidor.
