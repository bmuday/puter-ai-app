export interface ChatMessage {
    role: 'user' | 'assistant' | 'system'
    content: string
    timestamp?: Date
}

export interface AIModel {
    id: string
    name: string
    provider: string
    description?: string
}

export interface ImageGenerationOptions {
    prompt: string
    size?: string
    n?: number
    model?: string
}

export interface TextCompletionOptions {
    prompt: string
    model?: string
    maxTokens?: number
    temperature?: number
}