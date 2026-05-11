import { defineStore } from 'pinia'

export const usePokemonStore = defineStore('pokemon', {
  state: () => ({
    pokemons: [],
    pokemonCache: {},
    loaded: false
  }),

  actions: {
    async fetchPokemons() {
  if (this.loaded) return

  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=200')
  const data = await res.json()

  const detailed = await Promise.all(
    data.results.map(async (p) => {
      const res = await fetch(p.url)
      const poke = await res.json()

      return {
        name: poke.name,
        image: poke.sprites.front_default,
        types: poke.types.map(t => t.type.name) 
      }
    })
  )

  this.pokemons = detailed
  this.loaded = true
},

    async fetchPokemonByName(name) {
  if (this.pokemonCache[name]) {
    return this.pokemonCache[name]
  }

  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
  const data = await res.json()

  const pokemon = {
    name: data.name,    
    image: data.sprites.front_default,
    types: data.types.map(t => t.type.name),
    stats: data.stats.map(s => ({
      name: s.stat.name,
      value: s.base_stat
    }))
  }

  this.pokemonCache[name] = pokemon
  return pokemon
}
  }
})