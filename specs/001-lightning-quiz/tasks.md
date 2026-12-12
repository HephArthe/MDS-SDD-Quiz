# Tasks: Quiz Relâmpago

**Input**: `specs/001-lightning-quiz/` (plan.md, spec.md, research.md, data-model.md, quickstart.md)

**Prerequisites**: plan.md, spec.md

**Tests**: O plano inclui Vitest + React Testing Library; há testes só para a lógica da ronda e o fluxo principal.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode correr em paralelo (ficheiros diferentes, sem dependências por concluir)
- **[Story]**: história a que pertence (US1, US2, US3)

## Phase 1: Setup

- [X] T001 Criar o projeto React com Vite na raiz do repositório: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`
- [X] T002 [P] Configurar Vitest com React Testing Library (ambiente jsdom) em `vite.config.js` e adicionar o script `test` em `package.json`

---

## Phase 2: Foundational

**Purpose**: dados e lógica partilhados por todas as histórias

- [X] T003 [P] Escrever o conjunto fixo de cerca de 20 perguntas de tecnologia e programação, em português, em `src/data/questions.js`, respeitando `data-model.md` `Pergunta.options` (4 opções sem duplicados) e `Pergunta.answer` (índice 0–3)
- [X] T004 [P] Implementar em `src/round.js` as funções puras `shuffle`, `pickQuestions` (até 10 perguntas aleatórias, usa as disponíveis se houver menos, conforme `data-model.md` `Ronda.questions`) e `countScore`
- [X] T005 Testar `src/round.js` em `tests/round.test.js` (ordem aleatória, tamanho da ronda, pontuação, e que cada pergunta de `src/data/questions.js` cumpre `Pergunta.options` e `Pergunta.answer`)
- [X] T006 [P] Criar `src/styles.css` mobile-first (layout fluido, botões grandes, sem scroll horizontal de 320 px a 1920 px) e importá-lo em `src/main.jsx`

**Checkpoint**: lógica e estilos base prontos.

---

## Phase 3: User Story 1 - Jogar uma ronda relâmpago (Priority: P1) 🎯 MVP

**Goal**: o jogador começa uma ronda, responde com tempo limitado e vê a pontuação final.

**Independent Test**: cenário 1 e 2 do `quickstart.md` (ronda completa e tempo esgotado).

- [X] T007 [P] [US1] Criar `src/components/StartScreen.jsx` com o botão "Começar" (FR-001)
- [X] T008 [P] [US1] Criar `src/components/QuestionScreen.jsx`: mostra pergunta e opções, contador de 15 s com `setInterval` conforme `data-model.md` `QuestionScreen.timeLeft`, aceita só a primeira resposta (`QuestionScreen.chosen`), mostra certo/errado e a resposta certa, e só avança com o botão "Seguinte" (FR-002 a FR-005)
- [X] T009 [P] [US1] Criar `src/components/ResultScreen.jsx` com a pontuação "certas / total" (FR-006)
- [X] T010 [US1] Criar `src/App.jsx` com o estado da ronda (`screen`, `questions`, `index`, `score`, conforme `data-model.md` `Ronda`) a ligar os três ecrãs; sem persistência, recarregar volta ao início (FR-010)
- [X] T011 [US1] Testar o fluxo em `tests/App.test.jsx`: ronda completa, resposta errada mostra a certa, tempo esgotado conta como errada (timers falsos), segunda resposta ignorada

**Checkpoint**: quiz jogável de ponta a ponta (MVP).

---

## Phase 4: User Story 2 - Jogar de novo (Priority: P2)

**Goal**: começar nova ronda a partir do resultado.

**Independent Test**: cenário 3 do `quickstart.md`.

- [X] T012 [US2] Adicionar o botão "Jogar de novo" em `src/components/ResultScreen.jsx` e a função que repõe `score` a 0 e sorteia novas perguntas em `src/App.jsx` (FR-007, FR-008)
- [X] T013 [US2] Acrescentar a `tests/App.test.jsx` um teste de "Jogar de novo" com pontuação reposta a 0

**Checkpoint**: várias rondas seguidas funcionam.

---

## Phase 5: User Story 3 - Utilizar em qualquer dispositivo (Priority: P2)

**Goal**: app legível e fácil de tocar de 320 px a 1920 px.

**Independent Test**: cenário 4 do `quickstart.md`.

- [ ] T014 [US3] Ajustar `src/styles.css`: alvos de toque de pelo menos 44 px, tipografia legível, largura máxima no desktop e verificação manual a 320 px e 1280 px (FR-009, SC-004)

**Checkpoint**: as três histórias funcionam em qualquer largura.

---

## Phase 6: Polish

- [X] T015 [P] Escrever `README.md` curto com os comandos de `quickstart.md` (instalar, correr, testar)
- [ ] T016 Percorrer todos os cenários de `quickstart.md` e confirmar `npm test` a passar

---

## Dependencies & Execution Order

- Setup (T001–T002) → Foundational (T003–T006) → US1 → US2 e US3 (independentes entre si, ambos dependem de US1) → Polish.
- Dentro de US1: T007, T008 e T009 em paralelo; T010 depende deles; T011 depende de T010.
- T012 e T014 tocam em ficheiros de US1, por isso só depois de T010.

### Parallel Example: User Story 1

```text
T007 StartScreen.jsx | T008 QuestionScreen.jsx | T009 ResultScreen.jsx
```

## Implementation Strategy

- **MVP**: Setup + Foundational + US1 (T001–T011). Já é um quiz jogável.
- Depois US2 (T012–T013), US3 (T014) e Polish, validando cada história com o `quickstart.md`.
