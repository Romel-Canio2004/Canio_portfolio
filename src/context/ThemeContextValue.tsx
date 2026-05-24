import { createContext } from 'react'

type ThemeMode = 'light' | 'dark'

type ThemeContextType = {
  theme: ThemeMode
  toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)