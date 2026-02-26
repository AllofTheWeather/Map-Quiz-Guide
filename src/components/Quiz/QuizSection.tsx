import { useState, useCallback } from 'react'
import { quizQuestions } from '../../data/quizQuestions'
import QuestionCard from './QuestionCard'
import ScorePage from './ScorePage'

export default function QuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(quizQuestions.length).fill(null)
  )
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [showScore, setShowScore] = useState(false)

  const currentQuestion = quizQuestions[currentIndex]
  const answered = answers[currentIndex] !== null

  const handleSelect = useCallback((index: number) => {
    setSelectedIndex(index)
    setAnswers((prev) => {
      const next = [...prev]
      next[currentIndex] = index
      return next
    })
  }, [currentIndex])

  const handleSubmit = useCallback(() => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((i) => i + 1)
      setSelectedIndex(null)
    } else {
      setShowScore(true)
    }
  }, [currentIndex])

  const handleRetry = useCallback(() => {
    setCurrentIndex(0)
    setAnswers(Array(quizQuestions.length).fill(null))
    setSelectedIndex(null)
    setShowScore(false)
  }, [])

  const score = answers.filter(
    (a, i) => a !== null && a === quizQuestions[i].correctIndex
  ).length

  if (showScore) {
    return (
      <ScorePage
        score={score}
        total={quizQuestions.length}
        onRetry={handleRetry}
      />
    )
  }

  return (
    <QuestionCard
      question={currentQuestion}
      selectedIndex={selectedIndex}
      onSelect={handleSelect}
      onSubmit={handleSubmit}
      answered={answered}
    />
  )
}
