# Quickstart: validar o Quiz Relâmpago

## Pré-requisitos
- Node.js (versão LTS) e npm.

## Instalar e correr
```bash
npm install
npm run dev      # abre a app em http://localhost:5173
npm test         # testes unitários e de componentes
```

## Cenários de validação
1. **Ronda completa (US1)**: carregar em "Começar"; responder às 10 perguntas; confirmar o contador a
   descer de 15, feedback certo/errado, resposta certa visível quando se erra, avanço só com "Seguinte",
   e pontuação final certas/total.
2. **Tempo esgotado**: esperar 15 s numa pergunta; confirma-se que conta como errada e mostra a certa.
3. **Jogar de novo (US2)**: no resultado, "Jogar de novo"; pontuação a 0 e ordem de perguntas diferente
   (pode coincidir por acaso; repetir uma vez).
4. **Responsivo (US3)**: no DevTools, repetir uma ronda a 320 px e a 1280 px; sem scroll horizontal e
   com opções fáceis de tocar.
5. **Recarregar a meio**: voltar ao ecrã inicial.

Requisitos e critérios: [spec.md](./spec.md). Entidades: [data-model.md](./data-model.md).
