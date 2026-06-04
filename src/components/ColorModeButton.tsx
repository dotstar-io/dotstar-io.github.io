import { IconButton } from '@chakra-ui/react'
import { useColorMode } from '../hooks/useColorMode'
import { LuMoon, LuSun } from 'react-icons/lu'

export const ColorModeButton = () => {
  const { colorMode, toggle } = useColorMode()
  return (
    <IconButton
      aria-label="Toggle color mode"
      variant="ghost"
      size="sm"
      onClick={toggle}
    >
      {colorMode === 'light' ? <LuMoon /> : <LuSun />}
    </IconButton>
  )
}
