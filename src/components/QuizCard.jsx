function QuizCard({
  questionData,
  onAnswer,
  selectedAnswer,
  showResult
}) {

  return (
    <div className="quiz-card">

      <h2>{questionData.question}</h2>

      <div className="options">

        {questionData.options.map((option, index) => {

          let buttonClass = ""

          if (showResult) {

            if (option === questionData.correctAnswer) {
              buttonClass = "correct"
            }

            else if (option === selectedAnswer) {
              buttonClass = "wrong"
            }
          }

          return (
            <button
              key={index}
              className={buttonClass}
              onClick={() => onAnswer(option)}
              disabled={showResult}
            >
              {option}
            </button>
          )
        })}

      </div>

    </div>
  )
}

export default QuizCard