import type { ChatMessage, ImageGenerationOptions, TextCompletionOptions } from '~/types/puter'

export const usePuterAI = () => {
    const { $puter } = useNuxtApp()

    // ============ CHAT FUNCTIONS ============

    const chatCompletion = async (messages: ChatMessage[], model: string = 'gpt-4') => {
        try {
            const response = await $puter.ai.chat(messages, {
                model: model,
                stream: false
            })

            return {
                success: true,
                message: response.message,
                fullResponse: response
            }
        } catch (error) {
            console.error('Chat completion error:', error)
            return { success: false, error }
        }
    }

    const chatCompletionStream = async (
        messages: ChatMessage[],
        onChunk: (chunk: string) => void,
        model: string = 'gpt-4'
    ) => {
        try {
            const stream = await $puter.ai.chat(messages, {
                model: model,
                stream: true
            })

            for await (const chunk of stream) {
                onChunk(chunk.text || '')
            }

            return { success: true }
        } catch (error) {
            console.error('Chat stream error:', error)
            return { success: false, error }
        }
    }

    // ============ TEXT COMPLETION ============

    const textCompletion = async (options: TextCompletionOptions) => {
        try {
            const response = await $puter.ai.txt({
                prompt: options.prompt,
                model: options.model || 'gpt-4',
                max_tokens: options.maxTokens || 1000,
                temperature: options.temperature || 0.7
            })

            return {
                success: true,
                text: response.text,
                fullResponse: response
            }
        } catch (error) {
            console.error('Text completion error:', error)
            return { success: false, error }
        }
    }

    // ============ IMAGE GENERATION ============

    const generateImage = async (options: ImageGenerationOptions) => {
        try {
            const response = await $puter.ai.img({
                prompt: options.prompt,
                size: options.size || '1024x1024',
                n: options.n || 1,
                model: options.model || 'dall-e-3'
            })

            return {
                success: true,
                images: response.data,
                fullResponse: response
            }
        } catch (error) {
            console.error('Image generation error:', error)
            return { success: false, error }
        }
    }

    // ============ AVAILABLE MODELS ============

    const getAvailableModels = async () => {
        try {
            const models = await $puter.ai.models()
            return { success: true, models }
        } catch (error) {
            console.error('Error fetching models:', error)
            return { success: false, error }
        }
    }

    return {
        chatCompletion,
        chatCompletionStream,
        textCompletion,
        generateImage,
        getAvailableModels
    }
}