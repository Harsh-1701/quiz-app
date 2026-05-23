function StartScreen({ onStart }) {

  return (
    <div className="start-screen">

      <h1>Quiz App</h1>

      <p>
        Test your web development knowledge with fun multiple-choice questions.
      </p>

      <button onClick={onStart}>
        Start Quiz
      </button>

    </div>
  )
}

export default StartScreen