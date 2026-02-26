import styled from 'styled-components'
import type { GuideSection } from '../../data/guideContent'

const Section = styled.section`
  margin-bottom: 2rem;
`

const Heading = styled.h2`
  margin: 0 0 1rem 0;
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.text};
  padding-bottom: 0.5rem;
  border-bottom: 2px solid ${({ theme }) => theme.colors.primary};
`

const Paragraph = styled.p`
  margin: 0 0 1rem 0;
  font-size: 1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text};

  &:last-child {
    margin-bottom: 0;
  }
`

const GuideImage = styled.img`
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 0.5rem;
  margin: 1rem 0;
  display: block;
`

interface GuideContentProps {
  section: GuideSection
}

export default function GuideContent({ section }: GuideContentProps) {
  return (
    <Section>
      <Heading>{section.heading}</Heading>
      {section.content.map((paragraph, i) => (
        <Paragraph key={i}>{paragraph}</Paragraph>
      ))}
      {section.image && (
        <GuideImage src={section.image} alt={section.heading} />
      )}
    </Section>
  )
}
