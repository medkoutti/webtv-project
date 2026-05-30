<template>
  <div class="program-layout">
    <div class="header-image" :style="{ backgroundImage: 'url(' + image + ')' }">
      <div class="overlay">
        <h1 class="title">
          <i :class="icon"></i> {{ title }}
        </h1>
      </div>
    </div>

    <div class="content">
      <slot />
    </div>

    <div class="carousel">
      <h2>🎬 Vidéos recommandées</h2>
      <div class="carousel-track">
        <div v-for="n in 6" :key="n" class="video-card">
          <div class="thumb"></div>
          <p>Vidéo {{ n }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  icon: String,
  image: String
})
</script>

<style scoped>
.program-layout {
  max-width: 900px;
  margin: 0 auto;
  padding: 30px;
  color: #e6e6e6;
  line-height: 1.7;
  background: #0d1117;
 
}

.header-image {
  height: 260px;
  background-size: cover;
  background-position: center;
  position: relative;
}

.overlay {
  background: linear-gradient(180deg, transparent, rgba(0,0,0,0.8));
  height: 100%;
  display: flex;
  align-items: flex-end;
  padding: 20px;
}

.title {
  font-size: 32px;
  font-weight: bold;
  color: #00aaff;
}

.content {
  max-width: 900px;
  margin: auto;
  padding: 30px;
  line-height: 1.7;
}

.carousel {
  margin-top: 40px;
  padding: 20px;
}

.carousel-track {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  padding-bottom: 10px;
}

.video-card {
  min-width: 200px;
  background: #0d1117;
  border: 1px solid #0d2538;
  border-radius: 10px;
  padding: 10px;
}

.thumb {
  height: 110px;
  background: #1a1f27;
  border-radius: 8px;
  margin-bottom: 10px;
}
</style>
