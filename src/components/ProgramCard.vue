<template>
  <div class="program-card">
    <div class="content">
      <h3 class="title">{{ title }}</h3>
      <p class="description">{{ description }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  description: String
})
</script>

<style scoped>
.program-card {
  background: #0d1117;
  border: 1px solid #0d2538;
  border-radius: 12px;
  padding: 20px;
  transition: 0.25s ease;
  cursor: pointer;
}

.program-card:hover {
  transform: scale(1.03);
  border-color: #00aaff;
  box-shadow: 0 8px 20px rgba(0,0,0,0.4);
}

.title {
  font-size: 18px;
  font-weight: bold;
  color: #00aaff;
  margin-bottom: 10px;
}

.description {
  color: #ccc;
  font-size: 14px;
  line-height: 1.5;
}
</style>
