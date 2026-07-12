import { AIChatCommand } from '../command/AIChatCommand'
import { AIProvider } from '../provider/IAProvider'
export class AIService {

  constructor(private readonly aiProvider: AIProvider) {}

  async chat(aiChatCommand: AIChatCommand) {
    return this.aiProvider.chat(aiChatCommand);
  }
}
