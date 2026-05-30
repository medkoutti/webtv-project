<template>
  <main class="player-section">
    <div class="player-header">
      <div class="live-badge">
        <span class="pulse-dot"></span> EN DIRECT
      </div>
      <span class="channel-name">Chaoui Vision</span>
    </div>

    <div class="video-container">
      <video 
        ref="videoPlayer"
        controls
        autoplay
        muted
        playsinline
        class="main-video">
      </video>
    </div>

    <div class="status-bar">
      <span>
        <i class="fas fa-check-circle"></i>
        Merci de nous faire part de vos suggestions pour améliorer le contenu de cette chaîne.
      </span>
    </div>
  </main>
</template>

<script setup>
import Hls from "hls.js";
import { onMounted, onBeforeUnmount, ref } from "vue";

const videoPlayer = ref(null);
const streamUrl = "https://stream.chaouivision.com/iptv/channel/1.m3u8";
let hls = null;

onMounted(() => {
  if (!videoPlayer.value) return;

  // Configuration plus tolérante pour éviter l'écran noir
  const hlsConfig = {
    maxBufferLength: 60,        // On augmente le buffer à 60s pour laisser le temps au VPS
    maxMaxBufferLength: 120,
    enableWorker: true,
    lowLatencyMode: false,      // ON DÉSACTIVE pour tester la stabilité
    autoStartLoad: true,
    startLevel: -1,
    // Paramètre CRUCIAL pour les flux qui redémarrent souvent
    manifestLoadingTimeOut: 20000,
    xhrSetup: function (xhr) {
      xhr.withCredentials = false;
    },
  };

  if (Hls.isSupported()) {
    hls = new Hls(hlsConfig);
    
    // Log pour voir si le moteur HLS démarre
    console.log("HLS.js initialisé sur :", streamUrl);

    hls.attachMedia(videoPlayer.value);

    hls.on(Hls.Events.MEDIA_ATTACHED, () => {
      hls.loadSource(streamUrl);
    });

    hls.on(Hls.Events.MANIFEST_PARSED, (event, data) => {
      console.log("Manifeste chargé avec succès. Niveaux de qualité :", data.levels.length);
      
      // Force le volume et le muet par script pour rassurer le navigateur
      videoPlayer.value.muted = true;
      
      videoPlayer.value.play().catch((err) => {
        console.warn("Autoplay bloqué, attente interaction utilisateur.", err);
      });
    });

    // Écouteur pour voir si les morceaux de vidéo arrivent vraiment dans le lecteur
    hls.on(Hls.Events.FRAG_BUFFERED, (event, data) => {
      console.log("Segment vidéo injecté dans le player !");
    });

    hls.on(Hls.Events.ERROR, (event, data) => {
      if (data.fatal) {
        console.error("Erreur fatale rencontrée :", data.details);
        switch (data.type) {
          case Hls.ErrorTypes.NETWORK_ERROR:
            hls.startLoad();
            break;
          case Hls.ErrorTypes.MEDIA_ERROR:
            hls.recoverMediaError();
            break;
          default:
            hls.destroy();
            break;
        }
      }
    });

  } else if (videoPlayer.value.canPlayType("application/vnd.apple.mpegurl")) {
    videoPlayer.value.src = streamUrl;
    videoPlayer.value.muted = true;
  }
});

onBeforeUnmount(() => {
  if (hls) hls.destroy();
});
</script>
<style scoped>
/* Tes styles restent parfaits, rien à changer ici */
.player-section { 
  background: #161b22; 
  padding: 15px; 
  border-radius: 12px; 
  border: 1px solid #30363d;
  max-width: 900px;
  margin: 0 auto;
}

.video-container {
  position: relative;
  width: 100%;
  padding-top: 56.25%; 
  background: #000;
  border-radius: 8px;
  overflow: hidden;
}

.main-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain; /* Assure que l'image ne soit pas déformée */
}

.player-header { 
  display: flex; 
  justify-content: space-between; 
  align-items: center;
  margin-bottom: 12px; 
}

.channel-name {
  color: #8b949e;
  font-weight: bold;
}

.live-badge { 
  background: #cf222e; 
  color: white;
  padding: 4px 12px; 
  border-radius: 4px; 
  font-size: 11px; 
  font-weight: 800;
  display: flex; 
  align-items: center; 
  gap: 6px; 
}

.pulse-dot { 
  width: 6px; 
  height: 6px; 
  background: #fff; 
  border-radius: 50%; 
  animation: pulse 1.5s infinite; 
}

@keyframes pulse { 
  0% { transform: scale(1); opacity: 1; } 
  50% { transform: scale(1.5); opacity: 0.4; } 
  100% { transform: scale(1); opacity: 1; } 
}

.status-bar { 
  margin-top: 10px; 
  font-size: 13px; 
  color: #4caf50;
}
</style>