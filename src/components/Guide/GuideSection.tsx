import styled from 'styled-components'
import { guideContent } from '../../data/guideContent'
import GuideContent from './GuideContent'

const Container = styled.div`
  padding: 1rem 1.5rem;
  max-width: 800px;
  margin: 0 auto;
`

const PageTitle = styled.h1`
  margin: 0 0 1.5rem 0;
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
`

export default function GuideSection() {
  return (
    <Container>
      <PageTitle>Guide</PageTitle>
      {guideContent.map((section) => (
        <GuideContent key={section.id} section={section} />
      ))}
    </Container>
  )
}
