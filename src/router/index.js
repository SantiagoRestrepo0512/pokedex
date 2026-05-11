import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import PokemonDetail from '../pages/PokemonDetail.vue'


const router = createRouter({
  history: createWebHistory(),
  routes : [
  {
    path: '/',
    name: 'home',
    component: Home
  },
  {
    path: '/pokemon/:name',
    name: 'details',
    component: PokemonDetail
  }
]
})

export default router