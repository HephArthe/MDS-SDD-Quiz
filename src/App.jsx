import { useState } from 'react'
import { questions as allQuestions } from './data/questions.js'
import { pickQuestions, countScore } from './round.js'
import StartScreen from './components/StartScreen.jsx'
import QuestionScreen from './components/QuestionScreen.jsx'
import ResultScreen from './components/ResultScreen.jsx'

export default function App() {
  const [screen, setScreen] = useState('start') // start | question | result
  const [questions, setQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([]) // índice escolhido ou null (tempo esgotado)

  function start() {
    setQuestions(pickQuestions(allQuestions))
    setIndex(0)
    setAnswers([])
    setScreen('question')
  }

  function next(chosen) {
    setAnswers([...answers, chosen])
    if (index + 1 < questions.length) setIndex(index + 1)
    else setScreen('result')
  }

  return (
    <main>
      {screen === 'start' && <StartScreen onStart={start} />}
      {screen === 'question' && (
        <QuestionScreen
          key={index}
          question={questions[index]}
          number={index + 1}
          total={questions.length}
          onNext={next}
        />
      )}
      {screen === 'result' && (
        <ResultScreen score={countScore(questions, answers)} total={questions.length} onRestart={start} />
      )}
    </main>
  )
}
