import { Box, Container, HStack, Image, Text } from '@chakra-ui/react'
import { ColorModeButton } from './ColorModeButton'

export const Header = () => (
  <Box
    borderBottomWidth="1px"
    borderColor="border"
    bg="bg.surface"
    position="sticky"
    top="0"
    zIndex="sticky"
  >
    <Container maxW="6xl" py="3">
      <HStack justify="space-between">
        <HStack gap="3">
          <Image
            src="/dotstarai-logo.svg"
            alt="Dot Star"
            h="8"
            _dark={{ display: 'none' }}
          />
          <Image
            src="/dotstarai-logo-dark.svg"
            alt="Dot Star"
            h="8"
            display="none"
            _dark={{ display: 'block' }}
          />
          <Box h="5" w="1px" bg="border" />
          <Text fontWeight="medium" color="fg.muted" textStyle="sm">
            Documentation
          </Text>
        </HStack>
        <ColorModeButton />
      </HStack>
    </Container>
  </Box>
)
