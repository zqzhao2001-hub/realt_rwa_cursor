export interface ModelConfig {
  id: string
  name: string
  backups: string[]
}

export const MODELS = {
  embedding: {
    id: 'text-embedding-3-small',
    name: 'Embedding',
    backups: [],
  },

  ranking: {
    id: 'MiniMax-M3',
    name: '内容挑选',
    backups: ['mimo-v2.5', 'claude-sonnet-4-6'],
  },

  daily: {
    id: 'claude-sonnet-4-6',
    name: '日常问答',
    backups: ['MiniMax-M3', 'mimo-v2.5'],
  },

  reasoning: {
    id: 'deepseek-v4-pro',
    name: '复杂推理',
    backups: ['gpt-5.5', 'claude-opus-4-8'],
  },

  verification: {
    id: 'claude-sonnet-4-6',
    name: '答案验证',
    backups: ['mimo-v2.5', 'MiniMax-M3'],
  },
} as const satisfies Record<string, ModelConfig>

export type ModelRole = keyof typeof MODELS
