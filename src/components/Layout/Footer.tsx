import styled from 'styled-components'

const StyledFooter = styled.footer`
  padding: 1rem 1.5rem 5rem;
  text-align: center;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textMuted};
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`

export default function Footer() {
  return <StyledFooter>Tourism Guide © 2025</StyledFooter>
}
