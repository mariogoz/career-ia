import { FastifyPluginAsync } from 'fastify'
import { createChatHandler } from '../../handler/chat.handler'

const chatRouter: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  fastify.post('/v1/chat', createChatHandler)
}

export default chatRouter



