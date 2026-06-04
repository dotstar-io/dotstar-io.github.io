export interface Repo {
  name: string
  displayName: string
  description: string
  category: 'mcp' | 'platform' | 'libraries' | 'tools'
  icon?: string
}

export const repos: Repo[] = [
  {
    name: 'dotstar-ldex-mcp-server',
    displayName: 'LDEx MCP Server',
    description: 'AI-powered data mapping to LIMRA Data Exchange (LDEx) standards — automates enrollment, EOI, and benefits data transformation',
    category: 'mcp',
  },
  {
    name: 'dotstar-dx-mcp-server',
    displayName: 'DX MCP Server',
    description: 'AI-powered operations for the Dot Star Data Exchange platform — initiate transfers, monitor pipelines, and manage integrations',
    category: 'mcp',
  },
  {
    name: 'dotstar-rules',
    displayName: 'Dot Star Rules',
    description: 'Configurable business rules engine for insurance and employee benefits eligibility, validation, and workflow automation',
    category: 'platform',
  },
  {
    name: 'datasonnet-node',
    displayName: 'DataSonnet Node',
    description: 'High-performance data mapping and transformation runtime — convert between JSON, XML, CSV, and industry formats with a declarative DSL',
    category: 'libraries',
    icon: '/datasonnet-icon.svg',
  },
  {
    name: 'dotstar-flow',
    displayName: 'Dot Star Flow',
    description: 'Vendor-agnostic integration compiler — define data exchange workflows once, deploy to any integration platform',
    category: 'platform',
  },
  {
    name: 'dotstar-ldex-models',
    displayName: 'LDEx Models',
    description: 'TypeScript models for LIMRA Data Exchange — BEM, RSP, and EOI schemas with full type safety',
    category: 'libraries',
  },
  {
    name: 'dotstar-dx-platform',
    displayName: 'Dot Star DX Platform',
    description: 'Enterprise data exchange platform for insurance carriers, vendors, and benefit administrators',
    category: 'platform',
  },
  {
    name: 'dotstar-n8n-nodes',
    displayName: 'n8n Nodes',
    description: 'Custom workflow automation nodes for the n8n platform — connect Dot Star services to any system',
    category: 'tools',
  },
  {
    name: 'ai-ui-components',
    displayName: 'AI UI Components',
    description: 'React component library with AI-native patterns, built on Chakra UI v3 with Dot Star branding',
    category: 'libraries',
  },
]

export const categoryLabels: Record<Repo['category'], string> = {
  mcp: 'MCP Servers',
  platform: 'Platform',
  libraries: 'Libraries',
  tools: 'Tools',
}
