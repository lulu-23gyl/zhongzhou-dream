<template>
  <div class="min-h-screen relative flex flex-col">
    <div class="paper-texture"></div>
    <div class="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-palace-red via-palace-gold to-palace-red"></div>
    
    <header class="flex items-center justify-center p-4 bg-rice-paper/50 backdrop-blur-sm border-b border-palace-gold/20 sticky top-0 z-40">
      <button @click="goBack" class="absolute left-4 p-2 rounded-full hover:bg-palace-gold/10 transition-colors">
        <svg class="w-6 h-6 text-palace-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
      </button>
      <h1 class="text-2xl font-calligraphy text-palace-red">{{ t.title }}</h1>
      <div class="top-controls absolute right-4">
        <div class="language-switch">
          <button @click="switchLanguage('zh')" :class="{ active: currentLang === 'zh' }">中文</button>
          <button @click="switchLanguage('en')" :class="{ active: currentLang === 'en' }">English</button>
        </div>
        <div class="user-controls">
          <button v-if="!isLoggedIn" @click="goToLogin" class="login-btn">登录</button>
          <div v-else class="user-menu">
            <span class="user-name">{{ userName }}</span>
            <button @click="logout" class="logout-btn">退出</button>
          </div>
        </div>
      </div>
    </header>

    <main class="flex-1 relative overflow-auto" style="z-index: 1;">
      <div class="scroll-bg mx-4 my-6 p-6 rounded-lg min-h-[calc(100vh-200px)]">
        <div class="absolute top-6 left-1/2 transform -translate-x-1/2">
          <div class="w-16 h-16 rounded-full bg-gradient-to-br from-palace-gold to-yellow-600 flex items-center justify-center shadow-lg">
            <span class="text-3xl">🏮</span>
          </div>
        </div>

        <div class="mt-20 space-y-6">
          <div
            v-for="module in modules"
            :key="module.id"
            class="card-guofeng p-5 rounded-xl hover:shadow-xl transition-all duration-300 cursor-pointer group"
            @click="enterModule(module)"
          >
            <div class="flex items-start gap-4">
              <div class="w-16 h-16 rounded-xl bg-gradient-to-br from-palace-red to-palace-dark flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span class="text-3xl">{{ module.icon }}</span>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-calligraphy text-palace-red mb-2">{{ module.title }}</h3>
                <p class="text-ink-black/70 text-sm leading-relaxed">{{ module.description }}</p>
              </div>
              <div class="flex items-center">
                <svg class="w-6 h-6 text-palace-gold group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </div>
            </div>
            <div class="mt-4 flex items-center gap-2">
              <span class="text-xs bg-palace-gold/20 text-palace-dark px-2 py-1 rounded-full">{{ module.tag }}</span>
              <span class="text-xs text-ink-black/50">{{ module.members }}</span>
            </div>
          </div>
        </div>

        <div class="mt-8 text-center">
          <div class="inline-flex items-center gap-2 text-palace-gold text-sm">
            <span>✨</span>
            <span>{{ t.moreComing }}</span>
            <span>✨</span>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const currentLang = ref(localStorage.getItem('language') || 'zh')
const isLoggedIn = ref(!!localStorage.getItem('token'))
const userName = ref(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).username : '')

const translations = {
  zh: {
    title: '织梦工坊',
    navHome: '首页',
    navWorkshop: '织梦工坊',
    navProfile: '我的',
    moreComing: '更多精彩内容即将上线',
    enterModule: '进入'
  },
  en: {
    title: 'Dream Workshop',
    navHome: 'Home',
    navWorkshop: 'Workshop',
    navProfile: 'Me',
    moreComing: 'More content coming soon',
    enterModule: 'Enter'
  }
}

const t = computed(() => translations[currentLang.value] || translations.zh)

const modules = computed(() => [
  {
    id: 1,
    icon: '🎮',
    title: currentLang.value === 'en' ? 'Dungeon Experience' : '副本体验',
    description: currentLang.value === 'en' 
      ? 'Travel through time and space, experience the historical stories of the Central Axis'
      : '穿越时空，体验中轴线上的历史故事，完成趣味任务获取积分',
    tag: currentLang.value === 'en' ? 'Interactive' : '互动体验',
    members: currentLang.value === 'en' ? '1.2k participants' : '1.2k 人参与'
  },
  {
    id: 2,
    icon: '🎁',
    title: currentLang.value === 'en' ? 'Creative Market' : '文创市集',
    description: currentLang.value === 'en'
      ? 'Central Axis themed cultural products, unique designs'
      : '中轴线主题文创产品，独特设计，传承文化精髓',
    tag: currentLang.value === 'en' ? 'Shopping' : '精选好物',
    members: currentLang.value === 'en' ? '500+ items' : '500+ 件商品'
  },
  {
    id: 3,
    icon: '🎨',
    title: currentLang.value === 'en' ? 'Dream Lab' : '梦创实验室',
    description: currentLang.value === 'en'
      ? 'Create your own Central Axis story, share with the world'
      : '创作属于你的中轴线故事，分享给全世界的朋友',
    tag: currentLang.value === 'en' ? 'Creation' : '创作空间',
    members: currentLang.value === 'en' ? '800+ works' : '800+ 作品'
  }
])

const goBack = () => {
  router.push('/main')
}

const goToHome = () => {
  router.push('/main')
}

const goToProfile = () => {
  router.push('/profile')
}

const enterModule = (module) => {
  if (module.id === 1) {
    window.open('/副本挑战/副本体验.html', '_blank')
  } else {
    alert(currentLang.value === 'en' 
      ? `${module.title} - Coming Soon!` 
      : `${module.title} - 敬请期待！`)
  }
}

const goToLogin = () => {
  router.push('/login')
}

const switchLanguage = (lang) => {
  currentLang.value = lang
  localStorage.setItem('language', lang)
}

const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  isLoggedIn.value = false
  userName.value = ''
  router.push('/login')
}

onMounted(() => {
  isLoggedIn.value = !!localStorage.getItem('token')
  if (localStorage.getItem('user')) {
    userName.value = JSON.parse(localStorage.getItem('user')).username
  }
})
</script>

<style scoped>
.paper-texture {
  position: fixed;
  inset: 0;
  background: 
    url('/images/背景图片.png') center/cover no-repeat;
  opacity: 0.4;
  z-index: 0;
}

.top-controls {
  display: flex;
  gap: 12px;
  align-items: center;
}

.language-switch {
  display: flex;
  gap: 6px;
  background: rgba(255, 255, 255, 0.9);
  padding: 3px;
  border-radius: 16px;
  border: 2px solid var(--palace-gold);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.language-switch button {
  background: none;
  border: none;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--palace-red);
  cursor: pointer;
  transition: all 0.3s ease;
}

.language-switch button.active {
  background: linear-gradient(135deg, var(--palace-red), #E94B6A);
  color: var(--palace-gold);
  box-shadow: 0 2px 6px rgba(196, 30, 58, 0.4);
}

.user-controls {
  display: flex;
  align-items: center;
  gap: 6px;
}

.login-btn {
  background: linear-gradient(135deg, var(--palace-gold), #DAA520);
  border: none;
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--palace-dark);
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.login-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 3px 12px rgba(255, 215, 0, 0.4);
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.9);
  padding: 6px 14px;
  border-radius: 16px;
  border: 2px solid var(--palace-gold);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.user-name {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--palace-red);
  white-space: nowrap;
}

.logout-btn {
  background: linear-gradient(135deg, var(--palace-red), #E94B6A);
  border: none;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--palace-gold);
  cursor: pointer;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 2px 6px rgba(196, 30, 58, 0.4);
}

.scroll-bg {
  position: relative;
  background: linear-gradient(to bottom, 
    rgba(245, 240, 230, 0.7) 0%, 
    rgba(237, 228, 211, 0.7) 5%, 
    rgba(245, 240, 230, 0.7) 50%, 
    rgba(237, 228, 211, 0.7) 95%, 
    rgba(245, 240, 230, 0.7) 100%
  );
  border-left: 6px solid var(--palace-gold);
  border-right: 6px solid var(--palace-gold);
  border-radius: 0;
}

.scroll-bg::before,
.scroll-bg::after {
  content: '';
  position: absolute;
  left: -6px;
  right: -6px;
  height: 16px;
  background: linear-gradient(90deg, 
    #D4AF37 0%, 
    #FFD700 50%, 
    #D4AF37 100%
  );
  border-radius: 8px;
}

.scroll-bg::before {
  top: -8px;
}

.scroll-bg::after {
  bottom: -8px;
}
</style>
