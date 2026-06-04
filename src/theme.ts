import { createSystem, defaultConfig } from '@chakra-ui/react'

export const system = createSystem(defaultConfig, {
  globalCss: {
    body: {
      colorPalette: 'brand',
      color: 'fg',
      bg: 'bg.canvas',
    },
  },
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#e6f5fb' },
          100: { value: '#cceaf7' },
          200: { value: '#99d5ef' },
          300: { value: '#66c0e7' },
          400: { value: '#33abdf' },
          500: { value: '#189bd7' },
          600: { value: '#137cac' },
          700: { value: '#0e5d81' },
          800: { value: '#0a3e56' },
          900: { value: '#051f2b' },
          950: { value: '#021018' },
        },
      },
      fonts: {
        heading: { value: 'Outfit Variable, Inter, system-ui, sans-serif' },
        body: { value: 'Outfit Variable, Inter, system-ui, sans-serif' },
        mono: { value: "Menlo, Monaco, Consolas, 'Courier New', monospace" },
      },
    },
    semanticTokens: {
      colors: {
        bg: {
          canvas: { value: { base: '{colors.gray.50}', _dark: '#0a0a0a' } },
        },
        'bg.surface': {
          value: { base: 'white', _dark: '#141414' },
        },
        'bg.subtle': {
          value: { base: '{colors.gray.50}', _dark: '#1a1a1a' },
        },
        border: {
          value: { base: '{colors.gray.200}', _dark: '#2a2a2a' },
        },
        brand: {
          solid: { value: { base: '{colors.brand.500}', _dark: '{colors.brand.400}' } },
          fg: { value: { base: '{colors.brand.700}', _dark: '{colors.brand.300}' } },
          muted: { value: { base: '{colors.brand.100}', _dark: 'rgba(24, 155, 215, 0.1)' } },
        },
      },
    },
  },
})
