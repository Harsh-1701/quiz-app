import { useState } from 'react'

import questions from './data/questions'

import StartScreen from './components/StartScreen'
import QuizCard from './components/QuizCard'
import ResultScreen from './components/ResultScreen'

function App() {

  const [quizStarted, setQuizStarted] = useState(false)

  const [currentQuestion, setCurrentQuestion] = useState(0)

  const [score, setScore] = useState(0)

  const [selectedAnswer, setSelectedAnswer] = useState(null)

  const [showResult, setShowResult] = useState(false)

  const [quizFinished, setQuizFinished] = useState(false)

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

      } else {

        setQuizFinished(true)
      }

    }, 1500)
  }

  function restartQuiz() {

    setQuizStarted(false)

    setCurrentQuestion(0)

    setScore(0)

    setSelectedAnswer(null)

    setShowResult(false)

    setQuizFinished(false)
  }

  if (!quizStarted) {
    return <StartScreen onStart={startQuiz} />
  }

  if (quizFinished) {

    return (
      <ResultScreen
        score={score}
        totalQuestions={questions.length}
        onRestart={restartQuiz}
      />
    )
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