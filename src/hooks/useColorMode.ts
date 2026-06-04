import { useEffect, useState } from 'react'

type ColorMode = 'light' | 'dark'

function getInitial(): ColorMode {
  if (typeof window === 'undefined') return 'light'
  const stored = localStorage.getItem('chakra-ui-color-mode') as ColorMode | null
  if (stored) return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useColorMode() {
  const [colorMode, setColorMode] = useState<ColorMode>(getInitial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', colorMode === 'dark')
    document.documentElement.style.colorScheme = colorMode
    localStorage.setItem('chakra-ui-color-mode', colorMode)
  }, [colorMode])

  return {
    colorMode,
    toggle: () => setColorMode((m) => (m === 'light' ? 'dark' : 'light')),
  }
}
