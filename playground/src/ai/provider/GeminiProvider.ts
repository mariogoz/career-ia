import { AIChatCommand } from "../command/AIChatCommand";
import { AIChatCommandResponse } from "../command/AIChatCommandResponse";
import { AIProvider } from "./IAProvider";

export class GeminiProvider implements AIProvider {

    constructor(
        private readonly apikey: string,
        private readonly model: string
    ) {}

    async chat(aiChatCommand: AIChatCommand): Promise<AIChatCommandResponse> {
        return {
                "message": `Message GeminiProvider, ${aiChatCommand.message}`,
                "provider": "GeminiProvider",
                "model": "FREE"
        }
    }
}

