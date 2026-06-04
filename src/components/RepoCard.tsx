import { Badge, Box, Card, HStack, Icon, Image, Link, VStack } from '@chakra-ui/react'
import {
  LuArrowUpRight,
  LuBrainCircuit,
  LuServer,
  LuWrench,
  LuLibrary,
} from 'react-icons/lu'
import type { Repo } from '../data/repos'

const categoryIcon: Record<Repo['category'], React.ElementType> = {
  mcp: LuBrainCircuit,
  platform: LuServer,
  libraries: LuLibrary,
  tools: LuWrench,
}

const categoryColor: Record<Repo['category'], string> = {
  mcp: 'purple',
  platform: 'blue',
  libraries: 'teal',
  tools: 'gray',
}

export const RepoCard = ({ repo }: { repo: Repo }) => {
  const IconComponent = categoryIcon[repo.category]
  const docsUrl = `https://docs.dotstar.io/${repo.name}/`

  return (
    <Link
      href={docsUrl}
      _hover={{ textDecoration: 'none' }}
      display="block"
      h="full"
    >
      <Card.Root
        size="md"
        h="full"
        transition="all 0.2s"
        _hover={{
          transform: 'translateY(-2px)',
          shadow: 'md',
          borderColor: 'brand.solid',
        }}
        borderWidth="1px"
        borderColor="border"
      >
        <Card.Body>
          <HStack align="flex-start" gap="4" h="full">
            {repo.icon ? (
              <Box
                p="1.5"
                borderRadius="lg"
                bg="brand.muted"
                flexShrink={0}
              >
                <Image src={repo.icon} alt="" boxSize="6" />
              </Box>
            ) : (
              <Box
                p="2"
                borderRadius="lg"
                bg="brand.muted"
                flexShrink={0}
              >
                <Icon color="brand.fg" boxSize="5">
                  <IconComponent />
                </Icon>
              </Box>
            )}
            <VStack align="flex-start" gap="2" flex="1" h="full">
              <HStack gap="2" w="full" justify="space-between">
                <Card.Title textStyle="sm" fontWeight="semibold">
                  {repo.displayName}
                </Card.Title>
                <Icon color="fg.muted" boxSize="3.5">
                  <LuArrowUpRight />
                </Icon>
              </HStack>
              <Card.Description lineClamp={4}>
                {repo.description}
              </Card.Description>
              <Box flex="1" />
              <Badge
                size="sm"
                variant="subtle"
                colorPalette={categoryColor[repo.category]}
              >
                {repo.category}
              </Badge>
            </VStack>
          </HStack>
        </Card.Body>
      </Card.Root>
    </Link>
  )
}
