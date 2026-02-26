import styled from 'styled-components'
import type { QuizQuestion } from '../../data/quizQuestions'

const Card = styled.div`
  margin: 1rem;
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 0.75rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
`

const QuestionText = styled.h2`
  margin: 0 0 1rem 0;
  font-size: 1.125rem;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.5;
`

const OptionsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`

const Option = styled.li<{ $selected?: boolean; $correct?: boolean; $incorrect?: boolean }>`
  padding: 0.75rem 1rem;
  margin-bottom: 0.5rem;
  border-radius: 0.5rem;
  border: 2px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme, $selected, $correct, $incorrect }) => {
    if ($correct) return theme.colors.success + '33'
    if ($incorrect) return theme.colors.error + '33'
    if ($selected) return theme.colors.primary + '22'
    return 'transparent'
  }};
  border-color: ${({ theme, $selected, $correct, $incorrect }) => {
    if ($correct) return theme.colors.success
    if ($incorrect) return theme.colors.error
    if ($selected) return theme.colors.primary
    return theme.colors.border
  }};
  color: ${({ theme }) => theme.colors.text};
  cursor: ${({ $correct, $incorrect }) => (($correct ?? false) || ($incorrect ?? false) ? 'default' : 'pointer')};
  font-size: 0.9375rem;

  &:hover {
    border-color: ${({ theme, $correct, $incorrect }) =>
      ($correct ?? false) || ($incorrect ?? false) ? 'inherit' : theme.colors.primary};
  }
`

const NextButton = styled.button`
  margin-top: 1rem;
  padding: 0.75rem 1.5rem;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  cursor: pointer;
  width: 100%;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
  }
`

interface QuestionCardProps {
  question: QuizQuestion
  selectedIndex: number | null
  onSelect: (index: number) => void
  onSubmit: () => void
  answered: boolean
}

export default function QuestionCard({
  question,
  selectedIndex,
  onSelect,
  onSubmit,
  answered,
}: QuestionCardProps) {
  const correctIndex = question.correctIndex

  return (
    <Card>
      <QuestionText>{question.question}</QuestionText>
      <OptionsList>
        {question.options.map((option, index) => (
          <Option
            key={index}
            $selected={selectedIndex === index}
            $correct={answered && index === correctIndex}
            $incorrect={answered && selectedIndex === index && index !== correctIndex}
            onClick={() => !answered && onSelect(index)}
          >
            {option}
          </Option>
        ))}
      </OptionsList>
      {answered && (
        <NextButton onClick={onSubmit} type="button">
          Next
        </NextButton>
      )}
    </Card>
  )
}
