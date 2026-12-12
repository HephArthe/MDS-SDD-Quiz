export default function ResultScreen({ score, total, onRestart }) {
  return (
    <section>
      <h1>Resultado</h1>
      <p className="score">{score} / {total}</p>
      <button className="primary" onClick={onRestart}>Jogar de novo</button>
    </section>
  )
}
