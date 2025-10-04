<template>
  <div class="home">
    <h1>Welcome to Puter AI App</h1>
    <p class="intro">Explore the power of AI with Puter.js services</p>
    
    <div class="features">
      <NuxtLink to="/chat" class="feature-card">
        <h2>💬 AI Chat</h2>
        <p>Have natural conversations with advanced AI models</p>
      </NuxtLink>
      
      <NuxtLink to="/text-completion" class="feature-card">
        <h2>✍️ Text Completion</h2>
        <p>Generate and complete text with AI assistance</p>
      </NuxtLink>
      
      <NuxtLink to="/image-generation" class="feature-card">
        <h2>🎨 Image Generation</h2>
        <p>Create stunning images from text descriptions</p>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.intro {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 3rem;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s, box-shadow 0.2s;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 20px rgba(0,0,0,0.15);
}

.feature-card h2 {
  font-size: 1.8rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
}
</style>