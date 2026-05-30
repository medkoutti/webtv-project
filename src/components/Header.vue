<template>
  <header class="top-bar">
    <div class="logo">
      <img src="../assets/cv_logo.png" class="logo-img" alt="ChaouiVision" />
    </div>

    <nav class="nav-links">
      <router-link to="/" class="nav-item">Accueil</router-link>
      <router-link to="/direct" class="nav-item">Contribution</router-link>
      <router-link to="/culture" class="nav-item">Culture</router-link>
      <router-link to="/histoire" class="nav-item">Histoire</router-link>
      <router-link to="/societe" class="nav-item">Société</router-link>
      <router-link to="/ecologie" class="nav-item">Écologie</router-link>
      <router-link to="/apropos" class="nav-item">À propos</router-link>
    </nav>
  </header>
</template>

<script setup>
</script>

<style scoped>
.top-bar { 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  padding: 15px 15; 
  border-bottom: 1px solid #0d2538; 
  margin-bottom: 20px; 
}

.logo {
  display: flex;
  align-items: center;
}

.logo-img {
  height: 60px;
  width: auto;
  object-fit: contain;
}

.nav-links { 
  display: flex; 
  gap: 20px; 
  align-items: center; 
}

.nav-item {
  color: #fff;
  text-decoration: none;
  padding: 6px 10px;
  font-size: 15px;
  transition: 0.3s;
}

.nav-item:hover {
  color: #00aaff;
}
</style>
