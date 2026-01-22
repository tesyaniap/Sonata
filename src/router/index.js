import { createRouter, createWebHistory } from 'vue-router'
import HomeUser from '@/components/HomeUser.vue'
import Description from '@/components/Description.vue'

const routes = [
  { path: '/', component: HomeUser },
  { path: '/description', component: Description }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
