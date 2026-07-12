import { PROVIDER_NAMES } from '../constant'
import { AIProvider } from './IAProvider'
import { AIConfig } from '../types/AIConfig'
import { FakeProvider } from './FakeProvider'
import { GeminiProvider } from './GeminiProvider'

const PROVIDER_REGISTRY: Record<string, new (config: AIConfig) => AIProvider> = {
    [PROVIDER_NAMES.FAKE]: FakeProvider,
    [PROVIDER_NAMES.GEMINI]: GeminiProvider,
}; 

class AIProviderFactory {
    create(config: AIConfig): AIProvider {
        const ProviderClass = PROVIDER_REGISTRY[config.provider];
        if (!ProviderClass) {
            throw new Error(`Provider no soportado: ${config.provider}`);
        }
        return new ProviderClass(config)
    }
}

export default AIProviderFactory