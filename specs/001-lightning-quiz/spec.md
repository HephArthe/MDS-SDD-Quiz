# Feature Specification: Quiz Relâmpago

**Feature Branch**: `001-lightning-quiz`

**Created**: 2026-12-12

**Status**: Draft

**Input**: User description: "Quero uma web app de um quiz relâmpago"

## Clarifications

### Session 2026-12-12

- Q: Quanto tempo deve o jogador ter para responder a cada pergunta? → A: 15 segundos
- Q: Quando o jogador responde mal ou o tempo acaba, a app deve mostrar qual era a resposta certa? → A: Sim, mostra a certa e espera que o jogador carregue em "Seguinte"
- Q: Sobre que tema devem ser as perguntas do quiz? → A: Tecnologia e programação
- Q: O jogador deve ver a melhor pontuação das rondas anteriores no mesmo dispositivo? → A: Não, nada fica guardado entre sessões

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Jogar uma ronda relâmpago (Priority: P1)

O jogador abre a app, inicia uma ronda e responde a uma sequência de perguntas de escolha múltipla, cada uma com um tempo curto para responder. No fim vê a pontuação.

**Why this priority**: É o núcleo do produto; sozinha já entrega um quiz jogável.

**Independent Test**: Iniciar uma ronda, responder (ou deixar esgotar o tempo) a todas as perguntas e verificar que a pontuação final aparece e está correta.

**Acceptance Scenarios**:

1. **Given** o ecrã inicial, **When** o jogador carrega em "Começar", **Then** vê a primeira pergunta com as opções de resposta e um contador de tempo visível.
2. **Given** uma pergunta ativa, **When** o jogador escolhe uma opção, **Then** a app indica se acertou (mostrando a resposta certa se errou) e só avança quando o jogador carrega em "Seguinte".
3. **Given** uma pergunta ativa, **When** o tempo esgota sem resposta, **Then** a pergunta conta como errada, a app mostra a resposta certa e só avança quando o jogador carrega em "Seguinte".
4. **Given** a última pergunta respondida, **When** a ronda termina, **Then** o jogador vê o total de respostas certas sobre o total de perguntas.

---

### User Story 2 - Jogar de novo (Priority: P2)

No fim de uma ronda, o jogador pode começar outra imediatamente, com perguntas em ordem diferente.

**Why this priority**: Torna o quiz repetível e divertido, mas depende da ronda base.

**Independent Test**: Concluir uma ronda, escolher "Jogar de novo" e confirmar que começa uma ronda nova com a pontuação a zero.

**Acceptance Scenarios**:

1. **Given** o ecrã de resultados, **When** o jogador escolhe "Jogar de novo", **Then** começa nova ronda com pontuação a zero.
2. **Given** duas rondas seguidas, **When** o jogador as compara, **Then** a ordem das perguntas pode diferir.

---

### User Story 3 - Utilizar em qualquer dispositivo (Priority: P2)

O jogador usa a app no telemóvel, tablet ou computador, sem perder legibilidade nem facilidade de toque.

**Why this priority**: Exigido pela constituição do projeto (design responsivo).

**Independent Test**: Jogar uma ronda completa numa largura de ecrã pequena e numa grande, sem scroll horizontal nem elementos cortados.

**Acceptance Scenarios**:

1. **Given** um ecrã de telemóvel, **When** o jogador joga, **Then** pergunta, opções e contador estão visíveis e as opções são fáceis de tocar.
2. **Given** um ecrã de computador, **When** o jogador joga, **Then** o conteúdo está legível e bem aproveitado.

---

### Edge Cases

- O jogador não responde a nenhuma pergunta: a ronda termina com 0 certas.
- O jogador recarrega a página a meio da ronda: volta ao ecrã inicial (a ronda não é retomada).
- O jogador clica várias vezes na mesma opção ou noutra após responder: só a primeira resposta conta.
- Banco de perguntas com menos perguntas do que o tamanho da ronda: a ronda usa as disponíveis.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema MUST apresentar um ecrã inicial com a ação de começar uma ronda.
- **FR-002**: O sistema MUST apresentar uma pergunta de cada vez, com várias opções de resposta, das quais exatamente uma é correta.
- **FR-003**: O sistema MUST mostrar um contador de tempo visível por pergunta, com limite de 15 segundos, e tratar o esgotar do tempo como resposta errada.
- **FR-004**: O sistema MUST dar feedback imediato (certo/errado) após cada resposta, mostrar a resposta certa quando o jogador errar ou o tempo esgotar, e só avançar para a pergunta seguinte quando o jogador carregar em "Seguinte".
- **FR-005**: O sistema MUST aceitar apenas a primeira resposta a cada pergunta.
- **FR-006**: O sistema MUST mostrar no fim da ronda a pontuação (certas / total).
- **FR-007**: O jogador MUST poder iniciar nova ronda a partir do ecrã de resultados, com pontuação reposta a zero.
- **FR-008**: O sistema MUST apresentar as perguntas de uma ronda em ordem aleatória.
- **FR-009**: A interface MUST ser utilizável em ecrãs de telemóvel, tablet e computador, sem scroll horizontal.
- **FR-010**: O jogador MUST poder jogar sem criar conta nem iniciar sessão.

### Key Entities

- **Pergunta**: texto da pergunta, conjunto de opções de resposta e indicação da opção correta.
- **Ronda**: sequência de perguntas jogada de uma vez, com pontuação atual e estado (em curso / terminada).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Um jogador novo começa a primeira ronda em menos de 10 segundos após abrir a app, sem instruções.
- **SC-002**: Uma ronda completa demora menos de 3 minutos.
- **SC-003**: 95% dos jogadores de teste concluem uma ronda sem ajuda.
- **SC-004**: A ronda é jogável de ponta a ponta, sem conteúdo cortado, em larguras de ecrã de 320 px a 1920 px.

## Assumptions

- O jogador joga sozinho, no próprio dispositivo; não há modo multijogador nem tabela de classificação online.
- Cada ronda tem 10 perguntas de escolha múltipla, com 4 opções e 15 segundos por pergunta.
- As perguntas vêm de um conjunto fixo incluído na app, de tecnologia e programação, em português; não há criação de perguntas pelo utilizador.
- Os resultados não são guardados entre sessões (confirmado; sem melhor pontuação nem histórico).
- Requer um browser moderno; funcionamento offline fora do âmbito.
