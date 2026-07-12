import { RouteGenericInterface } from 'fastify'

export interface chatRequest {
    message: string
}
export interface chatResponse {
    provider: string
    model: string
    message: string
}

export interface postChatRequest extends RouteGenericInterface {
    Body: chatRequest
}