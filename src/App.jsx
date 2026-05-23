import { useState } from 'react'
import StartScreen from './components/StartScreen'

function App() {

  const [quizStarted, setQuizStarted] = useState(false)

  function startQuiz() {
    setQuizStarted(true)
  }

  if (!quizStarted) {
    return <StartScreen onStart={startQuiz} />
  }

  return (
    <div>
      <h1>Quiz Started</h1>
    </div>
  )
}

export default App