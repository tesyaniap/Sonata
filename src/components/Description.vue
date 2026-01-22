<!-- <script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const place = ref(null)
const router = useRouter()


onMounted(() => {
  const data = localStorage.getItem('selectedPlace')
  if (data) {
    place.value = JSON.parse(data)
  }
})
</script>

<template>
  <div v-if="place" class="detail">
    <img :src="place.image" class="detail-img" />

    <h2>{{ place.name }}</h2>
    <p>{{ place.category }}</p>
  </div>

  <p v-else>Data tidak ditemukan</p>
</template>

<style scoped>
.detail {
  padding: 30px;
}

.detail-img {
  width: 100%;
  max-height: 300px;
  object-fit: cover;
  border-radius: 20px;
}
</style> -->
