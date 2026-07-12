import { FastifyPluginAsync } from 'fastify'
import chatRouter from './ia/index'

const root: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  await fastify.register(chatRouter)
}

export default root
