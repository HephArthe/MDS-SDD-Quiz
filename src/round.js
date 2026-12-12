export const ROUND_SIZE = 10

// Fisher-Yates sobre uma cópia
export function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Até `size` perguntas em ordem aleatória; usa as que houver se forem menos
export function pickQuestions(all, size = ROUND_SIZE) {
  return shuffle(all).slice(0, size)
}

// answers[i] = índice escolhido, ou null se o tempo esgotou
export function countScore(questions, answers) {
  return questions.filter((q, i) => answers[i] === q.answer).length
}
