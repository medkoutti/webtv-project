<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <button class="close-btn" @click="$emit('close')">&times;</button>
      
      <div class="modal-header">
        <i class="fas fa-heart modal-icon"></i>
        <h2>Soutenir la WebTV</h2>
        <p>Votre aide nous permet de maintenir la qualité du stream et de rester indépendants.</p>
      </div>

      <div class="payment-section">
        <div id="paypal-button-container"></div>

        <div class="divider">
          <span>OU</span>
        </div>

        <button class="stripe-btn" @click="handleStripePayment">
          <i class="fas fa-credit-card"></i> Payer par Carte Bancaire
        </button>
      </div>

      <p class="modal-footer">Paiement sécurisé via PayPal & Stripe</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';

// On définit l'événement pour fermer le modal depuis le parent
const emit = defineEmits(['close']);

const handleStripePayment = () => {
  // Remplace par ton lien de paiement Stripe (Stripe Payment Link)
  window.open("https://buy.stripe.com/test_votre_lien", "_blank");
};

onMounted(() => {
  // On vérifie si le SDK PayPal est chargé (ajouté dans index.html)
  if (window.paypal) {
    window.paypal.Buttons({
      style: {
        layout: 'vertical',
        color:  'gold',
        shape:  'rect',
        label:  'paypal'
      },
      createOrder: (data, actions) => {
        return actions.order.create({
          purchase_units: [{
            amount: {
              value: '10.00' // Montant par défaut (tu peux le rendre dynamique)
            }
          }]
        });
      },
      onApprove: (data, actions) => {
        return actions.order.capture().then((details) => {
          alert('Merci pour votre don, ' + details.payer.name.given_name + ' !');
          emit('close'); // Ferme le modal après succès
        });
      },
      onError: (err) => {
        console.error('Erreur PayPal :', err);
      }
    }).render('#paypal-button-container');
  }
});
</script>

<style scoped>
/* Overlay (Arrière-plan sombre) */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(8px);
}

/* Contenu du Modal */
.modal-content {
  background: #161b22;
  color: white;
  padding: 40px;
  border-radius: 24px;
  width: 90%;
  max-width: 450px;
  position: relative;
  border: 1px solid #30363d;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
  text-align: center;
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 20px;
  background: none;
  border: none;
  color: #8b949e;
  font-size: 28px;
  cursor: pointer;
  transition: color 0.2s;
}

.close-btn:hover {
  color: #ff4d4d;
}

.modal-header h2 {
  margin: 15px 0 10px;
  font-weight: 800;
}

.modal-header p {
  color: #8b949e;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 25px;
}

.modal-icon {
  font-size: 40px;
  color: #E53935;
}

/* Section Paiement */
.payment-section {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.divider {
  display: flex;
  align-items: center;
  margin: 10px 0;
  color: #484f58;
  font-size: 12px;
  font-weight: bold;
}

.divider::before, .divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #30363d;
}

.divider span {
  padding: 0 10px;
}

/* Bouton Stripe */
.stripe-btn {
  background: #635bff;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 15px;
  transition: background 0.2s;
}

.stripe-btn:hover {
  background: #7a73ff;
}

.modal-footer {
  margin-top: 25px;
  font-size: 11px;
  color: #484f58;
  text-transform: uppercase;
  letter-spacing: 1px;
}
</style>