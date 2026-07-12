import fp from 'fastify-plugin'
import { FastifyPluginAsync } from 'fastify'
import { AIService } from '../ai/service/AIService'
import AIProviderFactory from '../ai/provider/AIProviderFactory'
import { AI_PROVIDER, AIConfig, AIProviderType } from '../ai/types/AIConfig'

declare module 'fastify' {
  interface FastifyInstance {
    aiService: AIService
  }
}

function loadAIConfig(): AIConfig {
  const apiProvider = process.env.AI_PROVIDER
  if (!apiProvider) {
    throw new Error('Required env AI_PROVIDER')
  }
  if(!AI_PROVIDER.includes(apiProvider as AIProviderType)) {
    throw new Error(`Provider ${apiProvider} not allowed`)
  }
  return {
    provider: apiProvider as AIProviderType
  }
}

const aiPlugin: FastifyPluginAsync = async (fastify) => {
  const aiConfig: AIConfig = loadAIConfig()
  const provider = new AIProviderFactory().create(aiConfig)
  const aiService = new AIService(provider)

  fastify.decorate('aiService', aiService)


}

export default fp(aiPlugin)
