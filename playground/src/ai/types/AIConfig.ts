export const AI_PROVIDER = ['fake', 'gemini', 'claude'] as const
export type AIProviderType = typeof AI_PROVIDER[number]

export interface AIConfig {
    provider: AIProviderType
}