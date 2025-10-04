<template>
  <div class="chat-container">
    <h2>AI Chat Assistant</h2>
    
    <div class="model-selector">
      <label>Model:</label>
      <select v-model="selectedModel">
        <option value="gpt-4">GPT-4</option>
        <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
        <option value="claude-3-opus">Claude 3 Opus</option>
        <option value="claude-3-sonnet">Claude 3 Sonnet</option>
      </select>
    </div>
    
    <div class="messages-container" ref="messagesContainer">
      <div 
        v-for="(msg, index) in messages" 
        :key="index" 
        :class="['message', msg.role]"
      >
        <div class="message-role">{{ msg.role }}</div>
        <div class="message-content">{{ msg.content }}</div>
      </div>
      
      <div v-if="isStreaming" class="message assistant streaming">
        <div class="message-role">assistant</div>
        <div class="message-content">{{ streamingMessage }}</div>
      </div>
      
      <div v-if="loading && !isStreaming" class="loading">
        <span>Thinking...</span>
      </div>
    </div>
    
    <div class="input-container">
      <textarea 
        v-model="userInput" 
        @keydown.enter.prevent="sendMessage"
        placeholder="Type your message... (Press Enter to send)"
        :disabled="loading"
      ></textarea>
      <button @click="sendMessage" :disabled="loading || !userInput.trim()">
        {{ loading ? 'Sending...' : 'Send' }}
      </button>
      <button @click="clearChat" class="clear-btn">Clear</button>
      <label>
        <input type="checkbox" v-model="useStreaming" />
        Stream response
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ChatMessage } from '~/types/puter'

const { chatCompletion, chatCompletionStream } = usePuterAI()

const messages = ref<ChatMessage[]>([])
const userInput = ref('')
const loading = ref(false)
const selectedModel = ref('gpt-4')
const useStreaming = ref(true)
const isStreaming = ref(false)
const streamingMessage = ref('')
const messagesContainer = ref<HTMLElement>()

const sendMessage = async () => {
  if (!userInput.value.trim() || loading.value) return
  
  const userMessage: ChatMessage = {
    role: 'user',
    content: userInput.value,
    timestamp: new Date()
  }
  
  messages.value.push(userMessage)
  userInput.value = ''
  loading.value = true
  
  scrollToBottom()
  
  if (useStreaming.value) {
    isStreaming.value = true
    streamingMessage.value = ''
    
    await chatCompletionStream(
      messages.value,
      (chunk) => {
        streamingMessage.value += chunk
        scrollToBottom()
      },
      selectedModel.value
    )
    
    messages.value.push({
      role: 'assistant',
      content: streamingMessage.value,
      timestamp: new Date()
    })
    
    isStreaming.value = false
    streamingMessage.value = ''
  } else {
    const result = await chatCompletion(messages.value, selectedModel.value)
    
    if (result.success && result.message) {
      messages.value.push({
        role: 'assistant',
        content: result.message.content,
        timestamp: new Date()
      })
    }
  }
  
  loading.value = false
  scrollToBottom()
}

const clearChat = () => {
  messages.value = []
  userInput.value = ''
}

const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}
</script>

<style scoped>
.chat-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  height: 80vh;
  display: flex;
  flex-direction: column;
}

.model-selector {
  margin-bottom: 20px;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 8px;
}

.model-selector select {
  margin-left: 10px;
  padding: 5px 10px;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.messages-container {
  flex: 1;
  overflow-y: auto;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  background: #fafafa;
}

.message {
  margin-bottom: 15px;
  padding: 12px;
  border-radius: 8px;
  max-width: 80%;
}

.message.user {
  background: #007bff;
  color: white;
  margin-left: auto;
  text-align: right;
}

.message.assistant {
  background: #e9ecef;
  color: #333;
}

.message.streaming {
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.message-role {
  font-size: 0.8em;
  font-weight: bold;
  margin-bottom: 5px;
  opacity: 0.7;
  text-transform: uppercase;
}

.message-content {
  white-space: pre-wrap;
  word-wrap: break-word;
}

.loading {
  text-align: center;
  padding: 20px;
  color: #666;
  font-style: italic;
}

.input-container {
  display: flex;
  gap: 10px;
  align-items: flex-end;
}

.input-container textarea {
  flex: 1;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  resize: vertical;
  min-height: 60px;
  max-height: 120px;
  font-family: inherit;
}

.input-container button {
  padding: 12px 24px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  white-space: nowrap;
}

.input-container button:hover:not(:disabled) {
  background: #0056b3;
}

.input-container button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.clear-btn {
  background: #dc3545 !important;
}

.clear-btn:hover:not(:disabled) {
  background: #c82333 !important;
}

label {
  display: flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}
</style>