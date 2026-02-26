import { NavLink } from 'react-router-dom'
import styled from 'styled-components'

const Nav = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  padding: 0.75rem;
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  z-index: 100;
`

const NavItem = styled(NavLink)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.5rem 1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  text-decoration: none;
  font-size: 0.75rem;
  border-radius: 0.5rem;
  transition: color 0.2s, background 0.2s;

  &.active {
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
  }

  &:hover:not(.active) {
    color: ${({ theme }) => theme.colors.text};
  }
`

export default function Navigation() {
  return (
    <Nav>
      <NavItem to="/map" end>Map</NavItem>
      <NavItem to="/quiz">Quiz</NavItem>
      <NavItem to="/guide">Guide</NavItem>
    </Nav>
  )
}
