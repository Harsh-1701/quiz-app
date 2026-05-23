import { useState } from 'react'

import questions from './data/questions'

import StartScreen from './components/StartScreen'
import QuizCard from './components/QuizCard'

function App() {

  const [quizStarted, setQuizStarted] = useState(false)

  const [currentQuestion, setCurrentQuestion] = useState(0)

  const [score, setScore] = useState(0)

  const [selectedAnswer, setSelectedAnswer] = useState(null)

  const [showResult, setShowResult] = useState(false)

  function startQuiz() {
    setQuizStarted(true)
  }

  function handleAnswer(option) {

    setSelectedAnswer(option)

    setShowResult(true)

    if (
      option === questions[currentQuestion].correctAnswer
    ) {
      setScore(score + 1)
    }

    setTimeout(() => {

      const nextQuestion = currentQuestion + 1

      if (nextQuestion < questions.length) {

        setCurrentQuestion(nextQuestion)

        setSelectedAnswer(null)

        setShowResult(false)
      }

    }, 1500)
  }

  if (!quizStarted) {
    return <StartScreen onStart={startQuiz} />
  }

  return (
    <div className="app">

      <QuizCard
        questionData={questions[currentQuestion]}
        onAnswer={handleAnswer}
        selectedAnswer={selectedAnswer}
        showResult={showResult}
      />

      <p className="question-number">
        Question {currentQuestion + 1} of {questions.length}
      </p>

      <p className="score">
        Score: {score}
      </p>

    </div>
  )
}

export default App