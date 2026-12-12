import { useEffect, useState } from 'react'

const TIME_LIMIT = 15

export default function QuestionScreen({ question, number, total, onNext }) {
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT)
  const [chosen, setChosen] = useState(null) // só a primeira resposta conta
  const answered = chosen !== null || timeLeft === 0

  useEffect(() => {
    if (answered) return
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearTimeout(id)
  }, [timeLeft, answered])

  function choose(index) {
    if (!answered) setChosen(index)
  }

  function optionClass(index) {
    if (!answered) return 'option'
    if (index === question.answer) return 'option correct'
    if (index === chosen) return 'option wrong'
    return 'option'
  }

  const correct = chosen === question.answer
  let feedback = ''
  if (answered) feedback = correct ? 'Certo!' : chosen === null ? 'Tempo esgotado.' : 'Errado.'

  return (
    <section>
      <p className="meta">
        Pergunta {number} de {total} · <span aria-label="tempo restante">{timeLeft}s</span>
      </p>
      <h2>{question.text}</h2>
      <div className="options">
        {question.options.map((text, i) => (
          <button key={text} className={optionClass(i)} disabled={answered} onClick={() => choose(i)}>
            {text}
          </button>
        ))}
      </div>
      <p className="feedback" aria-live="polite">{feedback}</p>
      {answered && <button className="primary" onClick={() => onNext(chosen)}>Seguinte</button>}
    </section>
  )
}
