<template>
  <div class="home-container">
   
    
  </div>
  <section class="program-section">
  <h1 class="green">📺 Nos Programmes</h1>

  <div class="grid">
    <ProgramCard
      title="Culture & Patrimoine"
      description="Plongez au cœur des traditions des Aurès : musique, artisanat, poésie, coutumes et héritage ancestral."
    />

    <ProgramCard
      title="Histoire & Mémoire"
      description="Explorez le passé glorieux des Aurès et de l'Algérie à travers récits, archives et portraits historiques."
    />

    <ProgramCard
      title="Société & Débats"
      description="Un espace d'échange sur les réalités sociales, l'éducation, le quotidien et le vivre-ensemble."
    />

    <ProgramCard
      title="Écologie & Territoire"
      description="Initiatives environnementales, développement durable et préservation des paysages précieux des Aurès."
    />
  </div>
</section>

</template>

<script setup>

import ProgramCard from '../components/ProgramCard.vue'

</script>
<style scoped>
.green {
 color: rgb(163, 163, 34);
 background-color: hsl(66, 88%, 49%);
 font-size: x-large;
}
.home-container  {
max-width: 900px;
  margin: 0 auto;
  padding: 30px;
  color: #e6e6e6;
  line-height: 1.7;
  background: #0d1117;


}  
.program-section {
      margin: 0 auto;
  padding: 60px 60px;
    
}  

</style>