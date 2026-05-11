<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { setCookie, getCookie } from '../utils/cookies'

const router = useRouter()
const isOpen = ref(false)

const theme = ref('white')

  onMounted(() => {
    const saved = getCookie('theme')
    if (saved) {
      theme.value = saved
      document.body.style.background = saved
    }
  })

watch(theme, (val) => {
  setCookie('theme', val)

  document.body.style.background = val
})

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

const setPikachu = () => {
  router.push({
    path: '/',
    query: {
      search: 'pikachu'
    }
  })
  isOpen.value = false
}

const goHome = () => {
  router.push({
    path: '/',
    query: {}
  })
  isOpen.value = false
}
const goPikachu = () => {
  router.push({
    name: 'details',
    params: { name: 'pikachu' }
  })
  isOpen.value = false
}
</script>

<template>
  <nav class="navbar">
    
    <h2>Pokédex</h2>

    <div class="right-controls">
     <select v-model="theme" class="theme-select">
      <option value="white">Blanco</option>
      <option value="#f5f5f5">Gris claro</option>
      <option value="#1e1e2f">Oscuro</option>
      <option value="#ffeb3b">Amarillo</option>
    </select>


    <button class="hamburger" @click="toggleMenu">
      ☰
    </button>
    </div>
  

   
    <div :class="['menu', { open: isOpen }]">
      <button @click="goHome">Home</button>
      <button @click="setPikachu">Pikachu</button>
      <button @click="goPikachu">Ver Pikachu</button>
    </div>

  

  </nav>
</template>

<style scoped>

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  flex-wrap: wrap;

  background: rgba(20, 20, 30, 0.8);
  backdrop-filter: blur(10px);

  color: white;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.navbar h2 {
  font-weight: 600;
  letter-spacing: 1px;
}

.right-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.theme-select {
  background: rgba(255, 255, 255, 0.08);
  color: white;
  

  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;

  padding: 10px 38px 10px 12px;
  font-size: 13px;

  cursor: pointer;
  outline: none;

  min-width: 130px;

  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  box-shadow: 0 8px 20px rgba(0,0,0,0.25);

}

.theme-select:hover {
  background: rgba(79, 70, 229, 0.25);
  transform: translateY(-1px);
}

.theme-select:focus {
  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.3);
}

.theme-select option {
  background: #1e1e2f;
  color: white;
}

.hamburger {
  font-size: 26px;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.hamburger:hover {
  transform: scale(1.1);
}


.menu {
  position: absolute;
  top: 70px;
  right: 20px;

  background: rgba(30, 30, 50, 0.95);
  backdrop-filter: blur(10px);

  border-radius: 12px;
  padding: 10px;
  width: 200px;

  display: none;
  flex-direction: column;
  gap: 5px;

  box-shadow: 0 10px 30px rgba(0,0,0,0.4);
}


.menu.open {
  display: flex;
}


.menu button {
  background: none;
  border: none;
  color: white;
  padding: 10px;
  text-align: left;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}


.menu button:hover {
  background: #4f46e5; 
  transform: translateX(5px);
}


@media (min-width: 768px) {

   .navbar {
    flex-wrap: nowrap;
  }

  .right-controls {
    margin-left: auto;
  }
  
  .hamburger {
    display: none;
  }

  .menu {
    position: static;
    display: flex !important;
    flex-direction: row;
    width: auto;
    background: transparent;
    box-shadow: none;
  }

  .menu button {
    margin-left: 15px;
  }

  .menu button:hover {
    transform: scale(1.05);
  }

  .navbar {
    gap: 10px;
  }

  .right-controls {
    margin-left: 0;
    width: 100%;
    justify-content: flex-end;
  }
}
</style>