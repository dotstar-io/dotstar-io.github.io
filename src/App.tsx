import { useState } from 'react'
import {
  Box,
  Container,
  Grid,
  HStack,
  Icon,
  Input,
  Stack,
  Text,
  Tag,
} from '@chakra-ui/react'
import { LuSearch } from 'react-icons/lu'
import { Header } from './components/Header'
import { PasswordGate } from './components/PasswordGate'
import { RepoCard } from './components/RepoCard'
import { repos, categoryLabels, type Repo } from './data/repos'

const categories = Object.keys(categoryLabels) as Repo['category'][]

export const App = () => {
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem('ds-docs-auth') === '1',
  )
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<Repo['category'] | null>(null)

  if (!authed) {
    return <PasswordGate onSuccess={() => { sessionStorage.setItem('ds-docs-auth', '1'); setAuthed(true) }} />
  }

  const filtered = repos.filter((repo) => {
    const matchesSearch =
      !search ||
      repo.displayName.toLowerCase().includes(search.toLowerCase()) ||
      repo.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = !activeCategory || repo.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <Box minH="100vh">
      <Header />
      <Container maxW="6xl" py="10">
        <Stack gap="10">
          <Stack gap="3">
            <Text fontWeight="bold" textStyle="3xl">
              Technical Documentation
            </Text>
            <Text color="fg.muted" textStyle="lg" maxW="3xl">
              Welcome to the Dot Star documentation portal. Explore technical
              guides, API references, and integration resources for the
              Dot Star DX Platform and accelerators — purpose-built for
              employee benefits and insurance data exchange.
            </Text>
          </Stack>

          <Stack gap="4">
            <Box position="relative" maxW="md">
              <Icon
                position="absolute"
                left="3"
                top="50%"
                transform="translateY(-50%)"
                color="fg.muted"
                boxSize="4"
                zIndex="1"
              >
                <LuSearch />
              </Icon>
              <Input
                pl="10"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                size="md"
                variant="outline"
              />
            </Box>

            <HStack gap="2" flexWrap="wrap">
              <Tag.Root
                size="md"
                variant={activeCategory === null ? 'solid' : 'outline'}
                colorPalette="brand"
                cursor="pointer"
                onClick={() => setActiveCategory(null)}
              >
                <Tag.Label>All</Tag.Label>
              </Tag.Root>
              {categories.map((cat) => (
                <Tag.Root
                  key={cat}
                  size="md"
                  variant={activeCategory === cat ? 'solid' : 'outline'}
                  colorPalette="brand"
                  cursor="pointer"
                  onClick={() =>
                    setActiveCategory(activeCategory === cat ? null : cat)
                  }
                >
                  <Tag.Label>{categoryLabels[cat]}</Tag.Label>
                </Tag.Root>
              ))}
            </HStack>
          </Stack>

          <Grid
            gridTemplateColumns={{
              base: '1fr',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)',
            }}
            gap="4"
          >
            {filtered.map((repo) => (
              <RepoCard key={repo.name} repo={repo} />
            ))}
          </Grid>

          {filtered.length === 0 && (
            <Text color="fg.muted" textAlign="center" py="10">
              No projects match your search.
            </Text>
          )}
        </Stack>
      </Container>

      <Box borderTopWidth="1px" borderColor="border" mt="10">
        <Container maxW="6xl" py="6">
          <Text color="fg.muted" textStyle="sm">
            &copy; {new Date().getFullYear()} Dot Star, Inc. All rights reserved. Confidential.
          </Text>
        </Container>
      </Box>
    </Box>
  )
}
