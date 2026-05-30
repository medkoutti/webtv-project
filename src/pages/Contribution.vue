<template>
  <div class="video-form-container">
    <h2>Devenir contributeur</h2>
    <p class="subtitle">Partagez vos vidéos et participez à la programmation de la Web TV.</p>

    <form @submit.prevent="handleSubmit" class="video-form">
      <div class="form-group">
        <label for="username">Votre nom / Pseudonyme</label>
        <input 
          id="username"
          v-model="form.name" 
          type="text" 
          placeholder="Ex: Aksel ou Zerfa de Souk Ahres ou de Guelma" 
          required
        />
      </div>

      <div class="form-group">
        <label for="videoLink">Lien de la vidéo (Drive, WeTransfer...)</label>
        <input 
          id="videoLink"
          v-model="form.link" 
          type="url" 
          placeholder="https://..." 
          :class="{ 'input-error': error }"
          required
        />
        <span v-if="error" class="error-text">{{ error }}</span>
      </div>

      <div class="info-box">
        <strong>⚙️ Paramètres de partage :</strong>
        <p>Pour Google Drive, n'oubliez pas d'activer l'accès <em>"Tous les utilisateurs disposant du lien"</em>.</p>
      </div>

      <button type="submit" :disabled="isSubmitting" class="submit-btn">
        {{ isSubmitting ? 'Envoi en cours...' : 'Envoyer ma contribution' }}
      </button>
    </form>

    <div v-if="success" class="success-message">
      🎉 Merci ! Votre contribution a été ajoutée à notre liste de révision.
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const form = reactive({
  name: '',
  link: ''
})

const isSubmitting = ref(false)
const error = ref('')
const success = ref(false)

const validateUrl = (url) => {
  try {
    new URL(url)
    return true
  } catch (_) {
    return false
  }
}

const handleSubmit = async () => {
  error.value = ''
  success.value = false

  if (!validateUrl(form.link)) {
    error.value = "Le lien fourni ne semble pas valide."
    return
  }

  isSubmitting.value = true

  try {
    // URL de ton Webhook Make (Custom Webhook)
    const webhookUrl = 'https://hook.us1.make.com/TON_CODE_ICI'

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        link: form.link
      })
    })

    if (!response.ok) throw new Error()

    success.value = true
    form.name = ''
    form.link = ''
  } catch (err) {
    error.value = "Une erreur technique est survenue. Réessayez plus tard."
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.video-form-container {
  max-width: 550px;
  margin: 2rem auto;
  padding: 2.5rem;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

h2 {
  margin-top: 0;
  color: #2c3e50;
  font-size: 1.8rem;
}

.subtitle {
  color: #7f8c8d;
  font-size: 1rem;
  margin-bottom: 2rem;
  line-height: 1.4;
}

.form-group {
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
}

label {
  font-weight: 600;
  margin-bottom: 0.6rem;
  color: #34495e;
}

input {
  padding: 0.85rem;
  border: 2px solid #edf2f7;
  border-radius: 8px;
  font-size: 1rem;
  background: #f8fafc;
  transition: all 0.2s ease;
}

input:focus {
  outline: none;
  border-color: #42b883;
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(66, 184, 131, 0.1);
}

.input-error {
  border-color: #fc8181;
}

.error-text {
  color: #e53e3e;
  font-size: 0.85rem;
  margin-top: 0.4rem;
}

.info-box {
  background-color: #ebf8ff;
  border-left: 4px solid #3182ce;
  padding: 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  color: #2c5282;
  margin-bottom: 2rem;
}

.submit-btn {
  width: 100%;
  padding: 1rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.1s, background-color 0.2s;
}

.submit-btn:hover:not(:disabled) {
  background-color: #38a169;
  transform: translateY(-1px);
}

.submit-btn:active {
  transform: translateY(0);
}

.submit-btn:disabled {
  background-color: #cbd5e0;
  cursor: not-allowed;
}

.success-message {
  margin-top: 2rem;
  padding: 1.25rem;
  background-color: #f0fff4;
  border: 1px solid #c6f6d5;
  color: #2f855a;
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
}
</style>