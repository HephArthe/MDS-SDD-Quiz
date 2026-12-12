export default function StartScreen({ onStart }) {
  return (
    <section>
      <h1>Quiz Relâmpago</h1>
      <p>10 perguntas de tecnologia e programação. 15 segundos para cada uma.</p>
      <button className="primary" onClick={onStart}>Começar</button>
    </section>
  )
}
