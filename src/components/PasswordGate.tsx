import { useState } from 'react'
import {
  Box,
  Container,
  Image,
  Input,
  Stack,
  Text,
  Button,
} from '@chakra-ui/react'

const HASH = '330b221e2a756eda71c54f9f0474fcc566ca7c2b4bbee9f0eeb1ac00471f4c99'

async function sha256(message: string): Promise<string> {
  const data = new TextEncoder().encode(message)
  const buf = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export const PasswordGate = ({ onSuccess }: { onSuccess: () => void }) => {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const hash = await sha256(value)
    if (hash === HASH) {
      onSuccess()
    } else {
      setError(true)
      setValue('')
    }
  }

  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center">
      <Container maxW="sm">
        <form onSubmit={handleSubmit}>
          <Stack gap="6" align="center">
            <Image
              src="/dotstarai-logo.svg"
              alt="Dot Star"
              h="10"
              _dark={{ display: 'none' }}
            />
            <Image
              src="/dotstarai-logo-dark.svg"
              alt="Dot Star"
              h="10"
              display="none"
              _dark={{ display: 'block' }}
            />
            <Stack gap="1" textAlign="center">
              <Text fontWeight="semibold" textStyle="lg">
                Customer Documentation Portal
              </Text>
              <Text color="fg.muted" textStyle="sm">
                This portal is exclusively for Dot Star customers and partners.
                Enter your access code to continue.
              </Text>
            </Stack>
            <Input
              type="password"
              placeholder="Access code"
              value={value}
              onChange={(e) => { setValue(e.target.value); setError(false) }}
              size="lg"
              textAlign="center"
              autoFocus
            />
            {error && (
              <Text color="red.500" textStyle="sm">
                Incorrect access code. Please try again.
              </Text>
            )}
            <Button type="submit" colorPalette="brand" w="full" size="lg">
              Enter
            </Button>
            <Text color="fg.muted" textStyle="xs" textAlign="center">
              Need access? Contact your Dot Star account representative.
            </Text>
          </Stack>
        </form>
      </Container>
    </Box>
  )
}
