<template>
  <div class="text-completion">
    <h2>AI Text Completion</h2>
    
    <div class="controls">
      <div class="form-group">
        <label>Your Prompt:</label>
        <textarea 
          v-model="prompt" 
          placeholder="Enter your text prompt..."
          rows="6"
        ></textarea>
      </div>
      
      <div class="form-row">
        <div class="form-group">
          <label>Model:</label>
          <select v-model="model">
            <option value="gpt-4">GPT-4</option>
            <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
            <option value="claude-3-opus">Claude 3 Opus</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>Max Tokens:</label>
          <input 
            type="number" 
            v-model.number="maxTokens" 
            min="100" 
            max="4000"
          />
        </div>
        
        <div class="form-group">
          <label>Temperature ({{ temperature }}):</label>
          <input 
            type="range" 
            v-model.number="temperature" 
            min="0" 
            max="1" 
            step="0.1"
          />
        </div>
      </div>
      
      <button 
        @click="complete" 
        :disabled="loading || !prompt.trim()"
        class="complete-btn"
      >
        {{ loading ? 'Generating...' : 'Generate Completion' }}
      </button>
    </div>
    
    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Generating completion...</p>
    </div>
    
    <div v-if="completionText" class="result">
      <h3>Result:</h3>
      <div class="result-text">{{ completionText }}</div>
      <button @click="copyToClipboard" class="copy-btn">Copy to Clipboard</button>
    </div>
  </div>
</template>

<script setup lang="ts">
const { textCompletion } = usePuterAI()

const prompt = ref('')
const model = ref('gpt-4')
const maxTokens = ref(1000)
const temperature = ref(0.7)
const loading = ref(false)
const completionText = ref('')

const complete = async () => {
  if (!prompt.value.trim()) return
  
  loading.value = true
  completionText.value = ''
  
  const result = await textCompletion({
    prompt: prompt.value,
    model: model.value,
    maxTokens: maxTokens.value,
    temperature: temperature.value
  })
  
  loading.value = false
  
  if (result.success && result.text) {
    completionText.value = result.text
  }
}

const copyToClipboard = () => {
  navigator.clipboard.writeText(completionText.value)
  alert('Copied to clipboard!')
}
</script>

<style scoped>
.text-completion {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

.controls {
  background: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

.form-group textarea,
.form-group select,
.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-family: inherit;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.complete-btn {
  width: 100%;
  padding: 15px;
  background: #17a2b8;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
}

.complete-btn:hover:not(:disabled) {
  background: #138496;
}

.complete-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.loading {
  text-align: center;
  padding: 40px;
}

.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #17a2b8;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.result {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.result h3 {
  margin-top: 0;
  margin-bottom: 15px;
}

.result-text {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 4px;
  white-space: pre-wrap;
  word-wrap: break-word;
  margin-bottom: 15px;
  line-height: 1.6;
}

.copy-btn {
  padding: 10px 20px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.copy-btn:hover {
  background: #218838;
}
</style>