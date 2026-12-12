import { describe, it, expect } from 'vitest'
import { questions } from '../src/data/questions.js'
import { shuffle, pickQuestions, countScore, ROUND_SIZE } from '../src/round.js'

describe('questions data', () => {
  it('cada pergunta cumpre o data-model', () => {
    const ids = new Set(questions.map((q) => q.id))
    expect(ids.size).toBe(questions.length) // Pergunta.id único
    for (const q of questions) {
      expect(q.text.trim()).not.toBe('') // Pergunta.text não vazio
      expect(q.options).toHaveLength(4) // Pergunta.options
      expect(new Set(q.options).size).toBe(4)
      expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3).toBe(true) // Pergunta.answer
    }
  })
})

describe('round', () => {
  it('shuffle mantém os elementos e não altera o original', () => {
    const list = [1, 2, 3, 4, 5]
    const out = shuffle(list)
    expect(out.sort()).toEqual([1, 2, 3, 4, 5])
    expect(list).toEqual([1, 2, 3, 4, 5])
  })

  it('pickQuestions devolve ROUND_SIZE perguntas sem repetir', () => {
    const picked = pickQuestions(questions)
    expect(picked).toHaveLength(ROUND_SIZE)
    expect(new Set(picked.map((q) => q.id)).size).toBe(ROUND_SIZE)
  })

  it('pickQuestions usa as disponíveis se houver menos', () => {
    expect(pickQuestions(questions.slice(0, 3))).toHaveLength(3)
  })

  it('countScore conta só as certas; null (tempo esgotado) conta como errada', () => {
    const qs = [{ answer: 1 }, { answer: 0 }, { answer: 2 }]
    expect(countScore(qs, [1, 3, null])).toBe(1)
    expect(countScore(qs, [1, 0, 2])).toBe(3)
  })
})
