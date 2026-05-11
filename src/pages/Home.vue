<script setup>
import { ref, watch, onMounted, computed} from 'vue'
import PokemonTile from '../components/PokemonTile.vue'
import { useRoute, useRouter } from 'vue-router'
import { usePokemonStore } from '../stores/pokemonStore'

const store = usePokemonStore() 


const order = ref('asc')
const search = ref('')

const route = useRoute()
const router = useRouter()

const limit = 20
const offset = ref(0)


order.value = localStorage.getItem('order') || 'asc'
offset.value = Number(localStorage.getItem('offset')) || 0


onMounted(async () => {
  await store.fetchPokemons()
  

  const querySearch = route.query.search
  const localSearch = localStorage.getItem('search')

  search.value = querySearch || localSearch || ''

  
})

watch(search, (val) => {
  offset.value = 0  
  localStorage.setItem('search', val)

})

watch(order, (val) => { 
  localStorage.setItem('order', val)
})
  
watch(offset, (val) => {
  localStorage.setItem('offset', val)
})

watch(() => route.query.search, (val) => {
  search.value = val || ''
})


const filtrados = computed(() => {
  return store.pokemons.filter(p =>
    p.name.toLowerCase().includes(search.value.trim().toLowerCase())
  )
})
  
const paginados = computed(() => {
  return filtrados.value.slice(offset.value, offset.value + limit)
})

const ordenados = computed(() => {
  return [...paginados.value].sort((a, b) => {
    return order.value === 'asc'
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  })
})

const siguiente = () => {
  if (offset.value + limit < filtrados.value.length) {
    offset.value += limit
  }
}

const anterior = () => {
  if (offset.value >= limit) {
    offset.value -= limit
  }
}


</script>

<template>
  <h1 class="title">Pokedex</h1>
  <Navbar />

  <input 
    v-model="search" 
    placeholder="Buscar pokemon"
    class="search"
  />
  
  <div class="buttons">
<button @click="order = 'asc'">A-Z</button>
<button @click="order = 'desc'">Z-A</button>
  </div>

<div  class="container">
  <div v-for="p in ordenados" :key="p.name">
    <PokemonTile :pokemon="p" />
  </div>
</div>

  <div class="buttons">
<button @click="anterior">Anterior</button>
<button @click="siguiente">Siguiente</button>
  </div>
</template>

<style>

.title {
  text-align: center;
  font-size: 40px;
  font-weight: bold;
  color: #ff3b3b;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 20px;
  text-shadow: 2px 2px 0 #000;
}

.container {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  justify-content: center;
}

button {
  padding: 10px 15px;
  border: none;
  border-radius: 8px;
  background: #3b4cca;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-bottom: 20px;
  margin-top: 20px;
}

button:hover {
  background: #2a3699;
  transform: scale(1.05);
}

button:active {
  transform: scale(0.95);
}

.search {
  display: block;
  margin: 0 auto 20px auto;
  padding: 12px 15px;
  width: 250px;
  border-radius: 25px;
  border: 2px solid #ccc;
  outline: none;
  font-size: 14px;
  transition: 0.3s;
}

.search:focus {
  border-color: #3b4cca;
  box-shadow: 0 0 8px rgba(59, 76, 202, 0.5);
}

</style>