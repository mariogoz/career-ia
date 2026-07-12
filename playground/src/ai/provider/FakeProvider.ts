import { AIChatCommand } from "../command/AIChatCommand";
import { AIChatCommandResponse } from "../command/AIChatCommandResponse";
import { AIProvider } from "./IAProvider";

export class FakeProvider implements AIProvider {
    async chat(aiChatCommand: AIChatCommand): Promise<AIChatCommandResponse> {
        return {
                "message": `Message FAKE, ${aiChatCommand.message}`,
                "provider": "FAKE",
                "model": "FREE"
        }
    }
}

