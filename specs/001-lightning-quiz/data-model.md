# Data Model: Quiz Relâmpago

Todos os dados vivem em memória; nada é persistido.

## Pergunta (`src/data/questions.js`)
| Campo | Tipo | Regras |
|-------|------|--------|
| `id` | número | único |
| `text` | texto | não vazio |
| `options` | lista de 4 textos | sem duplicados |
| `answer` | número (0–3) | índice da opção correta; exatamente uma |

## Ronda (estado em `App.jsx`)
| Campo | Tipo | Regras |
|-------|------|--------|
| `questions` | lista de Pergunta | até 10, ordem aleatória (FR-008); usa as disponíveis se houver menos |
| `index` | número | pergunta atual, de 0 a `questions.length - 1` |
| `score` | número | respostas certas; começa a 0 |
| `screen` | `start` \| `question` \| `result` | ecrã visível |

## Estado da pergunta atual (em `QuestionScreen`)
| Campo | Tipo | Regras |
|-------|------|--------|
| `timeLeft` | número | começa em 15, desce 1 por segundo |
| `chosen` | número ou nulo | só a primeira resposta conta (FR-005) |

## Transições
`start` → `question` (Começar) → … → `result` (depois da última pergunta e "Seguinte") → `question` (Jogar de novo, `score` = 0).
Dentro da pergunta: aberta → respondida (clique ou `timeLeft` = 0) → "Seguinte".
