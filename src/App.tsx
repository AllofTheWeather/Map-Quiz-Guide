import { useState, useCallback } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider, createGlobalStyle } from 'styled-components'
import { lightTheme, darkTheme, type Theme } from './theme/theme'

const GlobalStyles = createGlobalStyle`
  body {
    background: ${({ theme }) => theme.colors.background};
  }
`
import Header from './components/Layout/Header'
import Navigation from './components/Layout/Navigation'
import Footer from './components/Layout/Footer'
import MapSection from './components/Map/MapSection'
import QuizSection from './components/Quiz/QuizSection'
import GuideSection from './components/Guide/GuideSection'

const THEME_KEY = 'tourism-guide-theme'

function getInitialTheme(): Theme {
  const stored = localStorage.getItem(THEME_KEY)
  if (stored === 'dark') return darkTheme
  return lightTheme
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === lightTheme ? darkTheme : lightTheme
      localStorage.setItem(THEME_KEY, next === darkTheme ? 'dark' : 'light')
      return next
    })
  }, [])

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header onToggleTheme={toggleTheme} isDark={theme === darkTheme} />
        <main style={{ flex: 1, paddingBottom: '80px' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/map" replace />} />
            <Route path="/map" element={<MapSection />} />
            <Route path="/quiz" element={<QuizSection />} />
            <Route path="/guide" element={<GuideSection />} />
          </Routes>
        </main>
        <Navigation />
        <Footer />
      </div>
    </ThemeProvider>
  )
}
