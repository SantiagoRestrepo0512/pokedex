<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePokemonStore } from '../stores/pokemonStore'
import PokemonTile from '../components/PokemonTile.vue'

const route = useRoute()
const store = usePokemonStore()

const pokemon = ref(null)

onMounted(async () => {
  pokemon.value = await store.fetchPokemonByName(route.params.name)

})
</script>

<template>
  <div v-if="pokemon" class="detail">

    <button @click="$router.back()">← Volver</button>

    <PokemonTile class="pokemon-tile" :pokemon="pokemon" />
    <p><strong>Tipos:</strong></p>
    <p>
      <span v-for="t in pokemon.types" :key="t">
        {{ t }} 
      </span>
    </p>

    <p><strong> Stats:</strong></p>
    <ul class="stats">
  <li v-for="s in pokemon.stats" :key="s.name" class="stat">
    
    <div class="stat-header">
      <span class="stat-name">{{ s.name }}</span>
      <span class="stat-value">{{ s.value }}</span>
    </div>

    <div class="bar-bg">
      <div 
        class="bar-fill"
        :style="{ width: s.value + '%' }"
      ></div>
    </div>

  </li>
</ul>

  </div>
</template>

<style>

.detail {
  max-width: 300px;
  margin: 20px auto;
  padding: 20px;
  text-align: center;
  background: #f5f5f5;
  border-radius: 10px;

  .pokemon-tile {
    pointer-events: none;
    margin: 0 auto;
  }
}
  

button {
  margin-bottom: 10px;
}

.stats {
  list-style: none;
  padding: 0;
  margin-top: 15px;
}

.stat {
  background: white;
  margin: 10px 0;
  padding: 10px 12px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.08);
}

.stat-header {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  font-weight: bold;
  margin-bottom: 6px;
  text-transform: capitalize;
}


.bar-bg {
  width: 100%;
  height: 6px;
  background: #eee;
  border-radius: 10px;
  overflow: hidden;
}


.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #3b4cca, #00c6ff);
  border-radius: 10px;
  transition: width 0.5s ease;
}

</style>

