import { AIChatCommand } from "../command/AIChatCommand"
import { AIChatCommandResponse } from "../command/AIChatCommandResponse"
export interface AIProvider {
    chat(aiChatCommand:AIChatCommand): Promise<AIChatCommandResponse>
}