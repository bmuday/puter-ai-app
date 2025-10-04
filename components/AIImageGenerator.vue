<template>
  <div class="image-generator">
    <h2>AI Image Generator</h2>
    
    <div class="controls">
      <div class="form-group">
        <label>Prompt:</label>
        <textarea 
          v-model="prompt" 
          placeholder="Describe the image you want to generate..."
          rows="4"
        ></textarea>
      </div>
      
      <div class="form-row">
        <div class="form-group">
          <label>Model:</label>
          <select v-model="model">
            <option value="dall-e-3">DALL-E 3</option>
            <option value="dall-e-2">DALL-E 2</option>
            <option value="stable-diffusion">Stable Diffusion</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>Size:</label>
          <select v-model="size">
            <option value="256x256">256x256</option>
            <option value="512x512">512x512</option>
            <option value="1024x1024">1024x1024</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>Number of images:</label>
          <select v-model.number="numberOfImages">
            <option :value="1">1</option>
            <option :value="2">2</option>
            <option :value="4">4</option>
          </select>
        </div>
      </div>
      
      <button 
        @click="generate" 
        :disabled="loading || !prompt.trim()"
        class="generate-btn"
      >
        {{ loading ? 'Generating...' : 'Generate Images' }}
      </button>
    </div>
    
    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Generating your images...</p>
    </div>
    
    <div v-if="generatedImages.length > 0" class="images-grid">
      <div 
        v-for="(image, index) in generatedImages" 
        :key="index"
        class="image-card"
      >
        <img :src="image.url" :alt="`Generated image ${index + 1}`" />
        <div class="image-actions">
          <a :href="image.url" download class="download-btn">Download</a>
        </div>
      </div>
    </div>
    
    <div v-if="error" class="error">
      {{ error }}
    </div>
  </div>
</template>

<script setup lang="ts">
const { generateImage } = usePuterAI()

const prompt = ref('')
const model = ref('dall-e-3')
const size = ref('1024x1024')
const numberOfImages = ref(1)
const loading = ref(false)
const generatedImages = ref<any[]>([])
const error = ref('')

const generate = async () => {
  if (!prompt.value.trim()) return
  
  loading.value = true
  error.value = ''
  generatedImages.value = []
  
  const result = await generateImage({
    prompt: prompt.value,
    model: model.value,
    size: size.value,
    n: numberOfImages.value
  })
  
  loading.value = false
  
  if (result.success && result.images) {
    generatedImages.value = result.images
  } else {
    error.value = 'Failed to generate images. Please try again.'
  }
}
</script>

<style scoped>
.image-generator {
  max-width: 1200px;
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
.form-group select {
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

.generate-btn {
  width: 100%;
  padding: 15px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
}

.generate-btn:hover:not(:disabled) {
  background: #218838;
}

.generate-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.loading {
  text-align: center;
  padding: 40px;
}

.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #007bff;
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

.images-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.image-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.image-card img {
  width: 100%;
  height: auto;
  display: block;
}

.image-actions {
  padding: 10px;
  background: #f9f9f9;
  text-align: center;
}

.download-btn {
  display: inline-block;
  padding: 8px 16px;
  background: #007bff;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-size: 14px;
}

.download-btn:hover {
  background: #0056b3;
}

.error {
  padding: 15px;
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  margin-top: 20px;
}
</style>