<template>
  <div 
    class="card" 
    :style="cardStyle"
    @click="$router.push(`/pokemon/${pokemon.name}`)"
  >
    <img :src="pokemon.image" />
    <h3>{{ pokemon.name }}</h3>
  </div>
</template>

<script>
export default {
  props: {
    pokemon: {
      type: Object,
      required: true
    }
  },

  computed: {
    cardStyle() {
      const types = this.pokemon.types

      
      if (!types || types.length === 0) {
        return { backgroundColor: '#ccc' }
      }

      
      if (types.length > 1) {
        return {
          background: `linear-gradient(135deg, 
            ${this.getColor(types[0])}, 
            ${this.getColor(types[1])}
          )`
        }
      }

      
      return {
        backgroundColor: this.getColor(types[0])
      }
    }
  },

  methods: {
    getColor(type) {
      const colors = {
        fire: '#f08030',
        water: '#6890f0',
        grass: '#78c850',
        electric: '#f8d030',
        psychic: '#f85888',
        ice: '#98d8d8',
        dragon: '#7038f8',
        dark: '#705848',
        fairy: '#ee99ac',
        normal: '#a8a878',
        fighting: '#c03028',
        flying: '#a890f0',
        poison: '#a040a0',
        ground: '#e0c068',
        rock: '#b8a038',
        bug: '#a8b820',
        ghost: '#705898',
        steel: '#b8b8d0'
      }

      return colors[type] || '#ccc'
    }
  }
}
</script>

<style>
.card {
  width: 130px;
  border-radius: 15px;
  padding: 15px;
  text-align: center;
  cursor: pointer;
  transition: 0.3s;
  box-shadow: 0 4px 10px rgba(0,0,0,0.15);
    
}

.card:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 8px 20px rgba(0,0,0,0.25);
}

.card img {
  width: 90px;
  transition: 0.3s;
}

.card:hover img {
  transform: scale(1.1);
}

.card h3 {
  text-transform: capitalize;
  margin-top: 10px;
  font-size: 16px;
}
</style>