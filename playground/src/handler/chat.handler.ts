import { FastifyRequest, FastifyReply } from 'fastify'
import { postChatRequest } from '../types/chat'
import { AIChatCommand } from '../ai/command/AIChatCommand'


export const createChatHandler = async (
request: FastifyRequest<postChatRequest>,
  reply: FastifyReply
) => {
    const { message } = request.body

    const command = new AIChatCommand(message);

    const aiService = request.server.aiService
    const result = await aiService.chat(command)

    return {
        result
    }
}
