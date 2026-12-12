import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import App from '../src/App.jsx'
import { questions } from '../src/data/questions.js'
import { ROUND_SIZE } from '../src/round.js'

const current = () => questions.find((q) => q.text === screen.getByRole('heading', { level: 2 }).textContent)
const click = (name) => fireEvent.click(screen.getByRole('button', { name }))

// cada tick é agendado após o render, por isso avança-se 1 s de cada vez
function expireTimer() {
  for (let i = 0; i < 15; i++) act(() => vi.advanceTimersByTime(1000))
}

function playRound(pick) {
  click('Começar')
  for (let i = 0; i < ROUND_SIZE; i++) {
    const q = current()
    click(q.options[pick(q)])
    click('Seguinte')
  }
}

describe('App', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('ronda completa com todas certas', () => {
    render(<App />)
    playRound((q) => q.answer)
    expect(screen.getByText('10 / 10')).toBeInTheDocument()
  })

  it('resposta errada mostra a certa e só avança com "Seguinte"', () => {
    render(<App />)
    click('Começar')
    const q = current()
    const wrong = (q.answer + 1) % 4
    click(q.options[wrong])
    expect(screen.getByText('Errado.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: q.options[q.answer] })).toHaveClass('correct')
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(q.text)
    click('Seguinte')
    expect(screen.getByText('Pergunta 2 de 10', { exact: false })).toBeInTheDocument()
  })

  it('só a primeira resposta conta', () => {
    render(<App />)
    click('Começar')
    const q = current()
    const wrong = (q.answer + 1) % 4
    click(q.options[wrong])
    fireEvent.click(screen.getByRole('button', { name: q.options[q.answer] })) // botão desativado
    expect(screen.getByText('Errado.')).toBeInTheDocument()
  })

  it('tempo esgotado conta como errada e mostra a certa', () => {
    render(<App />)
    click('Começar')
    const q = current()
    expireTimer()
    expect(screen.getByText('Tempo esgotado.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: q.options[q.answer] })).toHaveClass('correct')
  })

  it('sem responder a nenhuma a ronda termina com 0 certas', () => {
    render(<App />)
    click('Começar')
    for (let i = 0; i < ROUND_SIZE; i++) {
      expireTimer()
      click('Seguinte')
    }
    expect(screen.getByText('0 / 10')).toBeInTheDocument()
  })

  it('"Jogar de novo" repõe a pontuação a zero', () => {
    render(<App />)
    playRound((q) => q.answer)
    click('Jogar de novo')
    expect(screen.getByText('Pergunta 1 de 10', { exact: false })).toBeInTheDocument()
    for (let i = 0; i < ROUND_SIZE; i++) {
      expireTimer()
      click('Seguinte')
    }
    expect(screen.getByText('0 / 10')).toBeInTheDocument()
  })
})
