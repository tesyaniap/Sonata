<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'


// ================= HERO PROMO =================
const promo = ref([
  { id: 1, image: new URL('../assets/banner1.png', import.meta.url).href },
  { id: 2, image: new URL('../assets/banner2.png', import.meta.url).href },
  { id: 3, image: new URL('../assets/banner3.png', import.meta.url).href }
])

const currentPromo = ref(0)
let interval = null

onMounted(() => {
  interval = setInterval(() => {
    currentPromo.value =
      (currentPromo.value + 1) % promo.value.length
  }, 3000)
})

onUnmounted(() => {
  clearInterval(interval)
})

// ================= SEARCH & FILTER =================
const search = ref('')
const showFilter = ref(false)
const selectedCategory = ref('all')

// ================= DATA =================
const items = ref([
  {
    id: 1,
    name: 'Cafe Senja',
    category: 'Cafe',
    image:
      'https://img.freepik.com/free-vector/coffee-house-building_1284-14807.jpg'
  },
  {
    id: 2,
    name: 'Hotel Mewah',
    category: 'Hotel',
    image:
      'https://img.freepik.com/free-vector/flat-hotel-building_23-2148167459.jpg'
  },
  {
    id: 3,
    name: 'Resto Nusantara',
    category: 'Restaurant',
    image:
      'https://img.freepik.com/free-vector/flat-restaurant-with-lampposts_23-2147539585.jpg'
  },
  {
    id: 4,
    name: 'Cafe Pagi',
    category: 'Cafe',
    image:
      'https://img.freepik.com/free-vector/street-coffee-outdoors-composition_1284-39942.jpg'
  }
])

// ================= FILTER LOGIC =================
const filteredItems = computed(() => {
  return items.value.filter(item => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.value.toLowerCase())

    const matchCategory =
      selectedCategory.value === 'all' ||
      item.category === selectedCategory.value

    return matchSearch && matchCategory
  })
})

const openFilter = () => {
  showFilter.value = !showFilter.value
}
</script>

<template>
    <div class="app">
        <div class="dots">
      <span
        v-for="(p, index) in promo"
        :key="p.id"
        :class="{ active: index === currentPromo }"
        @click="currentPromo = index"
      ></span>
    </div>

  <!-- TOP BAR -->
  <div class="top">
    <div class="loc">
      <p class="locate">Location</p>
      <h4 class="lokasi">Jakarta, Indonesia</h4>
    </div>

    <nav class="app-nav">
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Explore</a></li>
        <li><a href="#">Notification</a></li>
        <li><a href="#">Message</a></li>
      </ul>
    </nav>

    <div class="src-bar">
      <input
        type="text"
        v-model="search"
        placeholder="Cari..."
      />

      <font-awesome-icon
        icon="fa-solid fa-sliders"
        class="icon"
        @click="openFilter"
      />

      <font-awesome-icon
        icon="fa-solid fa-bell"
        class="icon"
      />

      <div v-if="showFilter" class="filter-box">
        <p>Filter Category</p>
        <select v-model="selectedCategory">
          <option value="all">All</option>
          <option value="Cafe">Cafe</option>
          <option value="Hotel">Hotel</option>
          <option value="Restaurant">Restaurant</option>
        </select>
      </div>
    </div>
  </div>

  <!-- HERO PROMO -->
  <div class="hero">
    <img
      :src="promo[currentPromo].image"
      class="hero-img"
      alt="Promo"
    />
    </div>
  <!-- RESULT -->
   <div class="judul">
    <h2>Tempat</h2>
    <h2 class="lihat">Lihat Semua</h2>
   </div>
   
  <div class="result">
    <div
      v-for="item in filteredItems"
      :key="item.id"
      class="card"
      @click="goToDescription(item)"
    >
      <img
        :src="item.image"
        :alt="item.name"
        class="card-img"
      />

      <h4>{{ item.name }}</h4>
      <p>{{ item.category }}</p>
    </div>

    <p v-if="filteredItems.length === 0" class="empty">
      Data tidak ditemukan
    </p>
  </div>
    </div>
</template>

<style scoped>
* {
  font-family: 'Poppins', sans-serif;
}

.judul {
  margin: 20px 30px 10px;
  display: flex;
  justify-content: space-between; /* kiri & kanan */
  align-items: center;            /* sejajar vertikal */
}

.lihat {
  font-size: 1rem; /* opsional, biar kayak link */
  cursor: pointer;
  color: #0099ff;
}

/* HERO */
.hero {
  width: (100%-60px);
  height: 360px;
  margin: 20px 30px;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dots {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}

.dots span {
  width: 8px;
  height: 8px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  cursor: pointer;
}

.dots span.active {
  background: white;
}

/* TOP */
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 30px;
}

.locate {
  font-size: 12px;
  color: #999;
  margin-bottom: -25px;
  text-align: left;
}

.lokasi {
  font-size: 16px;
  font-weight: 600;
}

/* NAV */
.app-nav ul {
  list-style: none;
  display: flex;
  gap: 30px;
}

.app-nav a {
  text-decoration: none;
  color: #5f5f5f;
  font-weight: 500;
}

.app-nav a:hover {
  color: #000;
  text-decoration: underline;
}

/* SEARCH */
.src-bar {
  position: relative;
  display: flex;
  gap: 10px;
  align-items: center;
}

input {
  width: 240px;
  padding: 10px 14px;
  border-radius: 20px;
  border: 2px solid #ccc;
}

input:focus {
  border-color: #000;
}

.app
{
}

/* ICON */
.icon {
  font-size: 20px;
  cursor: pointer;
  color: #666;
}

.icon:hover {
  color: #000;
}

/* FILTER */
.filter-box {
  position: absolute;
  top: 45px;
  right: 0;
  background: white;
  padding: 12px;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

/* RESULT */
.result {
  padding: 20px 30px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.card {
  background: white;
  padding: 16px;
  border-radius: 14px;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08);
  transition: 0.2s;
}

.card:hover {
  transform: translateY(-6px);
}

.card-img {
  width: 100%;
  height: 130px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 10px;
}

.empty {
  color: #999;
}
</style>
