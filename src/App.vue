<template>
  <div class="container">
    <Header @open-donate="isModalOpen = true" />

    <!-- PLAYER FIXÉ EN HAUT -->
    <section class="video-persistent-section">
      <VideoPlayer />
    </section>

    <!-- CONTENU DES PAGES -->
    <div class="content-area">
      <router-view />
    </div>

    <Footer />

    <Teleport to="body">
      <DonateModal v-if="isModalOpen" @close="isModalOpen = false" />
    </Teleport>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import VideoPlayer from './components/VideoPlayer.vue'
import DonateModal from './components/DonateModal.vue'

const isModalOpen = ref(false)
</script>

<style scoped>
.container { 
  max-width: 1600px;
  margin: 0 auto;
  padding: 20px 40px;
  background: linear-gradient(180deg, #0a0f14 0%, #0d1117 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* SECTION PLAYER */
.video-persistent-section {
  margin-bottom: 30px;
  /* Optionnel : rendre le player sticky */
  /* position: sticky; top: 80px; z-index: 100; */
}

/* CONTENU DES PAGES */
.content-area {
  flex-grow: 1;
  margin-top: 20px;
}
</style>
