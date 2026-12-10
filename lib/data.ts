import { Bot, Server, Layout, Cloud, Cpu, LucideIcon } from 'lucide-react'

export type ProjectVideo = {
  src: string
  poster: string
  preview?: string
  captions?: string
  duration?: string
  title: string
}

export type Project = {
  /** Matches the MDX case study in content/projects/<id>.mdx */
  id: string
  name: string
  /** One line: what it is */
  tagline: string
  /** What I did on it */
  role: string
  period: string
  /** The problem and what I built, in two or three sentences */
  description: string
  /** Results that can be checked from the repo, a release or the live app */
  outcomes: string[]
  techStack: string[]
  images: string[]
  video?: ProjectVideo
  githubUrl?: string
  liveUrl?: string
  /** Label shown on the card, e.g. "GSoC 2026" */
  badge?: string
  /** Shown instead of code links when the work is not public */
  privateNote?: string
}

export const projects: Project[] = [
  {
    id: 'news-app',
    name: 'NewsAI',
    tagline: 'Multi-agent AI news platform',
    role: 'Solo: design, build, deploy',
    period: '2026',
    description:
      'Most news gets skimmed, not understood. NewsAI runs each article through a four-agent LangGraph pipeline (quality check, classification, summaries, bias analysis) and streams every step to the browser over SSE, with Gemini as the primary model and Groq as an automatic fallback.',
    outcomes: [
      'Live at newsai.atharvanaik.me, with a public demo film',
      'One timeout, retry and budget policy for every LLM call; partial results are flagged, never cached or charged',
      'Solana subscription payments verified server-side against a priced, reference-bound intent',
      '15 production issues documented in the README with the commits that fixed them'
    ],
    techStack: [
      'LangGraph',
      'FastAPI',
      'React',
      'PostgreSQL',
      'SSE',
      'Gemini + Groq',
      'Solana',
      'Docker'
    ],
    images: [
      '/videos/news-ai/newsai-demo-poster.webp',
      '/images/projects/news-ai/news-app1.png',
      '/images/projects/news-ai/news-app-2.png',
      '/images/projects/news-ai/news-app-3.png',
      '/images/projects/news-ai/news-app-4.png'
    ],
    video: {
      src: '/videos/news-ai/newsai-demo.mp4',
      poster: '/videos/news-ai/newsai-demo-poster.webp',
      preview: '/videos/news-ai/newsai-demo-preview.mp4',
      captions: '/videos/news-ai/newsai-demo.en.vtt',
      duration: '2:53',
      title: 'NewsAI product demo'
    },
    githubUrl: 'https://github.com/Atharva0506/news-app',
    liveUrl: 'https://newsai.atharvanaik.me/'
  },
  {
    id: 'chainvoice',
    name: 'Chainvoice v2',
    tagline: 'Private on-chain invoicing',
    role: 'GSoC 2026 contributor: privacy rebuild to mainnet',
    period: 'May – Nov 2026',
    badge: 'GSoC 2026',
    description:
      "Chainvoice's privacy layer broke when Lit Protocol shut down, and invoice details ended up on-chain where anyone could read them. I rebuilt it: invoices are encrypted in the browser with ECIES, only a 32-byte hash goes on-chain, and the ciphertext is delivered through ThruBox, a relay I built for it.",
    outcomes: [
      'Chainvoice v2.0.0 live on Base and Polygon mainnet, contracts verified on Sourcify',
      '135 merged PRs and 67 reviews across 4 repositories during GSoC',
      'Fixed all 5 blockers from the pre-launch QA and security audit',
      'JS bundle cut by 38% with lazy loading'
    ],
    techStack: [
      'React',
      'Solidity',
      'Foundry',
      'ECIES',
      'Wagmi / Viem',
      'IndexedDB',
      'GitHub Actions'
    ],
    images: ['/images/projects/chainvoice/chainvoice-banner.png'],
    githubUrl: 'https://github.com/StabilityNexus/Chainvoice',
    liveUrl: 'https://chainvoice.stability.nexus/'
  },
  {
    id: 'thrubox',
    name: 'ThruBox',
    tagline: 'Self-hostable encrypted mailbox relay',
    role: 'Designed and built it; lead maintainer',
    period: 'Jul 2026 – present',
    badge: 'Go',
    description:
      'When Waku rate limiting blocked invoice delivery, I designed ThruBox: one Go binary with embedded SQLite that stores and forwards opaque encrypted blobs and never sees plaintext, plus a TypeScript SDK that any app can use.',
    outcomes: [
      'Server v1.0.0 as a multi-arch Docker image on GHCR',
      'SDK @aossie-org/thrubox-client v1.1.0 on npm, published with provenance',
      'Closed a rate-limit bypass (spoofed X-Forwarded-For) and an unauthenticated delete endpoint found in security review',
      '48 merged PRs across the server and SDK repositories'
    ],
    techStack: ['Go', 'SQLite', 'TypeScript', 'Docker', 'GHCR', 'npm'],
    images: ['/images/projects/thrubox/thrubox-cover.png'],
    githubUrl: 'https://github.com/AOSSIE-Org/ThruBox-Server'
  },
  {
    id: 'vscode-ai-assistant',
    name: 'Internal AI Coding Assistant',
    tagline: 'RAG assistant for engineers at TCS',
    role: 'Project lead of a 20-member team; backend and AWS deployment',
    period: 'May – Nov 2025',
    badge: 'TCS',
    description:
      'Engineers lost time hunting through internal documentation. I led the team that built an internal AI coding assistant and designed its RAG pipeline: document chunking, embeddings, ChromaDB retrieval, multi-model LLM support with automatic fallback, and SSE streaming.',
    outcomes: [
      'Used daily by 300+ engineers',
      'The RAG pipeline was adopted as shared infrastructure by other internal AI teams',
      'Deployed on AWS within TCS’s governed VPC (EC2, ECS, S3, Lambda)'
    ],
    techStack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'SSE', 'AWS'],
    images: [
      '/images/projects/vscode-ai/vscode-ai-assistant-1.png',
      '/images/projects/vscode-ai/vscode-ai-assistant-2.png'
    ],
    privateNote: 'Internal TCS project: code is not public'
  },
  {
    id: 'nakama-ai',
    name: 'Nakama AI',
    tagline: 'AI companions with long-term memory',
    role: 'Solo: full-stack build',
    period: '2024',
    description:
      'Chatbots forget you between sessions. Nakama lets users create AI companions with their own personality and instructions, and recalls past conversations through Pinecone vector search.',
    outcomes: [
      'Semantic memory recall across sessions with Pinecone',
      'Custom personality and behaviour per companion'
    ],
    techStack: [
      'Next.js',
      'LangChain',
      'OpenAI API',
      'LLaMA-2 (Replicate)',
      'Pinecone',
      'Prisma'
    ],
    images: [
      '/images/projects/nakama-ai/nakama-ai-1.png',
      '/images/projects/nakama-ai/nakama-ai-2.png',
      '/images/projects/nakama-ai/nakama-ai-3.png',
      '/images/projects/nakama-ai/nakama-ai-4.png'
    ],
    githubUrl: 'https://github.com/Atharva0506/Nakama'
  }
]

export type SkillItem = {
  name: string
  level: 'advanced' | 'intermediate' | 'beginner'
}

export type SkillCategory = {
  items: SkillItem[]
  highlight?: boolean
  icon: LucideIcon
}

export const skills: Record<string, SkillCategory> = {
  'AI & LLM Engineering': {
    items: [
      { name: 'LangChain / LangGraph', level: 'advanced' },
      { name: 'RAG Systems', level: 'advanced' },
      { name: 'Gemini / Groq / OpenAI APIs', level: 'advanced' },
      { name: 'LLM fallback & streaming (SSE)', level: 'advanced' },
      { name: 'Vector DBs (ChromaDB, Pinecone)', level: 'intermediate' }
    ],
    highlight: true,
    icon: Bot
  },
  'Backend Development': {
    items: [
      { name: 'Python', level: 'advanced' },
      { name: 'FastAPI', level: 'advanced' },
      { name: 'Go', level: 'intermediate' },
      { name: 'Node.js / Express', level: 'intermediate' },
      { name: 'REST API Design', level: 'advanced' },
      { name: 'SSE / WebSockets', level: 'intermediate' }
    ],
    highlight: true,
    icon: Server
  },
  'Frontend Development': {
    items: [
      { name: 'React (Vite)', level: 'advanced' },
      { name: 'Next.js (App Router)', level: 'advanced' },
      { name: 'TypeScript', level: 'intermediate' },
      { name: 'Tailwind CSS', level: 'advanced' }
    ],
    highlight: true,
    icon: Layout
  },
  'Infrastructure & DevOps': {
    items: [
      { name: 'Docker', level: 'intermediate' },
      { name: 'AWS (EC2, ECS, S3, Lambda)', level: 'beginner' },
      { name: 'CI/CD (GitHub Actions, Jenkins)', level: 'intermediate' },
      { name: 'PostgreSQL / MongoDB / Redis', level: 'intermediate' },
      { name: 'npm & GHCR release pipelines', level: 'intermediate' },
      { name: 'Git & GitHub', level: 'advanced' }
    ],
    highlight: true,
    icon: Cloud
  },
  'Blockchain & Web3': {
    items: [
      { name: 'Solidity', level: 'beginner' },
      { name: 'Smart Contracts', level: 'beginner' },
      { name: 'Hardhat / Foundry', level: 'beginner' },
      { name: 'ECIES encryption', level: 'beginner' },
      { name: 'Web3.js / Ethers.js / Viem', level: 'intermediate' },
      { name: 'MetaMask & Wallets', level: 'intermediate' },
      { name: 'Ethereum / Solana', level: 'beginner' }
    ],
    highlight: true,
    icon: Cpu
  }
}
