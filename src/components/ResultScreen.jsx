function ResultScreen({
  score,
  totalQuestions,
  onRestart
}) {

  const percentage =
    Math.round((score / totalQuestions) * 100)

  return (
    <div className="result-screen">

      <h1>Quiz Completed</h1>

      <h2>
        Your Score: {score} / {totalQuestions}
      </h2>

      <h3>
        Percentage: {percentage}%
      </h3>

      <button onClick={onRestart}>
        Restart Quiz
      </button>

    </div>
  )
}

export default ResultScreen