export interface Theme {
  colors: {
    background: string
    surface: string
    text: string
    textMuted: string
    primary: string
    primaryHover: string
    border: string
    success: string
    error: string
  }
}

export const lightTheme: Theme = {
  colors: {
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#1e293b',
    textMuted: '#64748b',
    primary: '#2563eb',
    primaryHover: '#1d4ed8',
    border: '#e2e8f0',
    success: '#22c55e',
    error: '#ef4444',
  },
}

export const darkTheme: Theme = {
  colors: {
    background: '#0f172a',
    surface: '#1e293b',
    text: '#f1f5f9',
    textMuted: '#94a3b8',
    primary: '#3b82f6',
    primaryHover: '#60a5fa',
    border: '#334155',
    success: '#22c55e',
    error: '#ef4444',
  },
}
