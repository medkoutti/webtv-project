import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Contribution from '../pages/Contribution.vue'
import Apropos from '../pages/Apropos.vue'
import Culture from '../pages/Culture.vue'
import Histoire from '../pages/Histoire.vue'
import Societe from '../pages/Societe.vue'
import Ecologie from '../pages/Ecologie.vue'




const routes = [
  { path: '/', component: Home },
  { path: '/direct', component: Contribution },
  { path: '/apropos', component: Apropos },
    { path: '/culture', component: Culture },
  { path: '/histoire', component: Histoire },
  { path: '/societe', component: Societe },
  { path: '/ecologie', component: Ecologie },
]

export default createRouter({
  history: createWebHistory(),
  routes
})
