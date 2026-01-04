import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
import Editor from './pages/Editor.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/editor', component: Editor }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
