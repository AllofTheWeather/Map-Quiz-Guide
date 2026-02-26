import styled from 'styled-components'

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem;
  min-height: 300px;
`

const ScoreText = styled.h2`
  margin: 0 0 0.5rem 0;
  font-size: 2rem;
  color: ${({ theme }) => theme.colors.text};
`

const Subtext = styled.p`
  margin: 0 0 1.5rem 0;
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textMuted};
`

const RetryButton = styled.button`
  padding: 0.75rem 2rem;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
  }
`

interface ScorePageProps {
  score: number
  total: number
  onRetry: () => void
}

export default function ScorePage({ score, total, onRetry }: ScorePageProps) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0

  return (
    <Container>
      <ScoreText>You scored {score}/{total}</ScoreText>
      <Subtext>{percentage}% correct</Subtext>
      <RetryButton onClick={onRetry} type="button">
        Retry Quiz
      </RetryButton>
    </Container>
  )
}
