export const storageKey = 'canio-theme-preference'

export function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  const savedTheme = (localStorage.getItem(storageKey) as 'light' | 'dark' | null) ?? null
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return savedTheme ?? (prefersDark ? 'dark' : 'light')
}