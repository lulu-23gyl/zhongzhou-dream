<template>
  <div class="min-h-screen bg-rice-paper">
    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

onMounted(() => {
  const savedLang = localStorage.getItem('language')
  const token = localStorage.getItem('token')
  
  if (!savedLang && router.currentRoute.value.path !== '/language') {
    router.push('/language')
  } else if (savedLang && !token && router.currentRoute.value.path === '/language') {
    router.push('/login')
  }
})
</script>
