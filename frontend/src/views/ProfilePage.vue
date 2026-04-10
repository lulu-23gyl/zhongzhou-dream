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
      <div class="p-4">
        <div class="card-guofeng p-6 rounded-2xl text-center mb-6">
          <div class="relative inline-block">
            <div class="w-24 h-24 rounded-full overflow-hidden border-4 border-palace-gold shadow-lg mx-auto">
              <img :src="userAvatar" alt="avatar" class="w-full h-full object-cover" @error="handleAvatarError" />
            </div>
            <button class="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-palace-red text-white flex items-center justify-center shadow-lg">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
              </svg>
            </button>
          </div>
          <h2 class="text-2xl font-calligraphy text-palace-red mt-4">{{ userInfo.nickname || '织梦者' }}</h2>
          <p class="text-ink-black/50 text-sm mt-1">ID: {{ userInfo.id || '---' }}</p>
          <div class="flex justify-center gap-8 mt-4">
            <div class="text-center">
              <div class="text-2xl font-bold text-palace-red">{{ favoritesCount }}</div>
              <div class="text-xs text-ink-black/50">{{ t.favorites }}</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-palace-gold">{{ historyCount }}</div>
              <div class="text-xs text-ink-black/50">{{ t.history }}</div>
            </div>
          </div>
        </div>

        <div class="space-y-3">
          <button
            v-for="item in menuItems"
            :key="item.id"
            @click="handleMenuClick(item)"
            class="w-full card-guofeng p-4 rounded-xl flex items-center gap-4 hover:shadow-lg transition-all"
          >
            <div class="w-12 h-12 rounded-xl flex items-center justify-center" :class="item.bgColor">
              <span class="text-2xl">{{ item.icon }}</span>
            </div>
            <div class="flex-1 text-left">
              <h3 class="font-semibold text-ink-black">{{ item.title }}</h3>
              <p class="text-xs text-ink-black/50">{{ item.subtitle }}</p>
            </div>
            <svg class="w-5 h-5 text-palace-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>

        <button
          @click="handleLogout"
          class="w-full mt-6 py-4 rounded-xl border-2 border-palace-red text-palace-red font-semibold hover:bg-palace-red hover:text-white transition-all"
        >
          {{ t.logout }}
        </button>
      </div>
    </main>

    <transition name="fade">
      <div v-if="showFavoritesModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click.self="showFavoritesModal = false">
        <div class="bg-rice-paper rounded-2xl max-w-md w-full max-h-[70vh] overflow-hidden shadow-2xl border-2 border-palace-gold">
          <div class="p-4 border-b border-palace-gold/20 flex items-center justify-between">
            <h3 class="text-xl font-calligraphy text-palace-red">{{ t.myFavorites }}</h3>
            <button @click="showFavoritesModal = false" class="p-2 rounded-full hover:bg-palace-gold/10">
              <svg class="w-5 h-5 text-ink-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <div class="p-4 overflow-auto max-h-[50vh]">
            <div v-if="favoritesList.length === 0" class="text-center py-8 text-ink-black/50">
              <span class="text-4xl">📭</span>
              <p class="mt-2">{{ t.noFavorites }}</p>
            </div>
            <div v-else class="space-y-3">
              <div
                v-for="item in favoritesList"
                :key="item.id"
                class="flex items-center gap-3 p-3 bg-rice-paper rounded-lg border border-palace-gold/20"
              >
                <div class="w-12 h-12 rounded-lg bg-gradient-to-br from-palace-red/20 to-palace-gold/20 flex items-center justify-center">
                  <span class="text-2xl">🏛️</span>
                </div>
                <div class="flex-1">
                  <h4 class="font-semibold text-ink-black">{{ item.name }}</h4>
                  <p class="text-xs text-ink-black/50 line-clamp-1">{{ item.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <transition name="fade">
      <div v-if="showHistoryModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click.self="showHistoryModal = false">
        <div class="bg-rice-paper rounded-2xl max-w-md w-full max-h-[70vh] overflow-hidden shadow-2xl border-2 border-palace-gold">
          <div class="p-4 border-b border-palace-gold/20 flex items-center justify-between">
            <h3 class="text-xl font-calligraphy text-palace-red">{{ t.browseHistory }}</h3>
            <div class="flex items-center gap-2">
              <button @click="clearHistory" class="text-xs text-palace-red hover:underline">{{ t.clearHistory }}</button>
              <button @click="showHistoryModal = false" class="p-2 rounded-full hover:bg-palace-gold/10">
                <svg class="w-5 h-5 text-ink-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
          </div>
          <div class="p-4 overflow-auto max-h-[50vh]">
            <div v-if="historyList.length === 0" class="text-center py-8 text-ink-black/50">
              <span class="text-4xl">📜</span>
              <p class="mt-2">{{ t.noHistory }}</p>
            </div>
            <div v-else class="space-y-3">
              <div
                v-for="item in historyList"
                :key="item.id"
                class="flex items-center gap-3 p-3 bg-rice-paper rounded-lg border border-palace-gold/20"
              >
                <div class="w-12 h-12 rounded-lg bg-gradient-to-br from-palace-gold/20 to-palace-red/20 flex items-center justify-center">
                  <span class="text-2xl">🏛️</span>
                </div>
                <div class="flex-1">
                  <h4 class="font-semibold text-ink-black">{{ item.name }}</h4>
                  <p class="text-xs text-ink-black/50">{{ formatDate(item.created_at) }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { favoritesAPI, historyAPI, authAPI } from '../api'

const router = useRouter()
const currentLang = ref(localStorage.getItem('language') || 'zh')
const isLoggedIn = ref(!!localStorage.getItem('token'))
const userName = ref(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).username : '')

const spots = [
  {
    id: 1, 
    name: '钟鼓楼', 
    icon: '🔔', 
    position: 8,
    description: '钟鼓楼是北京中轴线北端的重要建筑，是明清两代的报时中心。'
  },
  {
    id: 2, 
    name: '万宁桥', 
    icon: '🌉', 
    position: 13,
    description: '万宁桥是北京中轴线上的重要桥梁，横跨什刹海入玉河处。'
  },
  {
    id: 3, 
    name: '景山公园', 
    icon: '⛰️', 
    position: 18,
    description: '景山公园位于北京中轴线的中心位置，是明清两代的皇家御苑。'
  },
  {
    id: 4, 
    name: '故宫', 
    icon: '🏛️', 
    position: 24,
    description: '故宫是中国明清两代的皇家宫殿，是世界上现存规模最大的木质结构古建筑之一。'
  },
  {
    id: 5, 
    name: '端门', 
    icon: '🚪', 
    position: 30,
    description: '端门是故宫的正门之一，位于天安门和午门之间。'
  },
  {
    id: 6, 
    name: '天安门', 
    icon: '🏯', 
    position: 36,
    description: '天安门是北京的象征，是明清两代皇城的正门。'
  },
  {
    id: 7, 
    name: '外金水桥', 
    icon: '🌉', 
    position: 42,
    description: '外金水桥是天安门前面的五座汉白玉石桥。'
  },
  {
    id: 8, 
    name: '太庙', 
    icon: '🛕', 
    position: 48,
    description: '太庙是明清两代皇帝祭祀祖先的场所。'
  },
  {
    id: 9, 
    name: '社稷坛', 
    icon: '🏮', 
    position: 54,
    description: '社稷坛是明清两代皇帝祭祀土地神和五谷神的场所。'
  },
  {
    id: 10, 
    name: '天安门广场', 
    icon: '🏛️', 
    position: 60,
    description: '天安门广场是世界上最大的城市广场，是中国政治和文化的中心。'
  },
  {
    id: 11, 
    name: '正阳门', 
    icon: '🚪', 
    position: 66,
    description: '正阳门是北京内城的正门，是明清两代北京的重要城门之一。'
  },
  {
    id: 12, 
    name: '南段道路', 
    icon: '🛣️', 
    position: 72,
    description: '中轴线南段道路是北京中轴线上的重要组成部分。'
  },
  {
    id: 13, 
    name: '天坛', 
    icon: '⛩️', 
    position: 78,
    description: '天坛是明清两代皇帝祭天、祈求五谷丰登的场所。'
  },
  {
    id: 14, 
    name: '先农坛', 
    icon: '🌾', 
    position: 84,
    description: '先农坛是明清两代皇帝祭祀先农神、举行亲耕仪式的场所。'
  },
  {
    id: 15, 
    name: '永定门', 
    icon: '🏯', 
    position: 90,
    description: '永定门是北京外城的正门，是北京中轴线南端的重要节点。'
  }
]

const userInfo = ref(JSON.parse(localStorage.getItem('user') || '{}'))
const userAvatar = ref(userInfo.value.avatar || '/images/图标.png')
const favoritesCount = ref(0)
const historyCount = ref(0)
const favoritesList = ref([])
const historyList = ref([])
const showFavoritesModal = ref(false)
const showHistoryModal = ref(false)

const translations = {
  zh: {
    title: '个人中心',
    navHome: '首页',
    navWorkshop: '织梦工坊',
    navProfile: '我的',
    favorites: '收藏',
    history: '足迹',
    myFavorites: '我的收藏',
    browseHistory: '浏览历史',
    noFavorites: '暂无收藏',
    noHistory: '暂无浏览记录',
    clearHistory: '清空',
    logout: '退出登录',
    accountSettings: '账号设置',
    aboutUs: '关于我们',
    settingsSubtitle: '修改个人信息',
    aboutSubtitle: '了解中轴织梦录'
  },
  en: {
    title: 'Profile',
    navHome: 'Home',
    navWorkshop: 'Workshop',
    navProfile: 'Me',
    favorites: 'Favorites',
    history: 'History',
    myFavorites: 'My Favorites',
    browseHistory: 'Browse History',
    noFavorites: 'No favorites yet',
    noHistory: 'No history yet',
    clearHistory: 'Clear',
    logout: 'Logout',
    accountSettings: 'Settings',
    aboutUs: 'About',
    settingsSubtitle: 'Edit profile',
    aboutSubtitle: 'Learn more'
  }
}

const t = computed(() => translations[currentLang.value] || translations.zh)

const menuItems = computed(() => [
  {
    id: 'favorites',
    icon: '❤️',
    title: t.value.myFavorites,
    subtitle: `${favoritesCount.value} ${currentLang.value === 'en' ? 'items' : '个景点'}`,
    bgColor: 'bg-red-100'
  },
  {
    id: 'history',
    icon: '📜',
    title: t.value.browseHistory,
    subtitle: `${historyCount.value} ${currentLang.value === 'en' ? 'records' : '条记录'}`,
    bgColor: 'bg-amber-100'
  },
  {
    id: 'settings',
    icon: '⚙️',
    title: t.value.accountSettings,
    subtitle: t.value.settingsSubtitle,
    bgColor: 'bg-blue-100'
  },
  {
    id: 'about',
    icon: 'ℹ️',
    title: t.value.aboutUs,
    subtitle: t.value.aboutSubtitle,
    bgColor: 'bg-green-100'
  }
])

const handleAvatarError = () => {
  userAvatar.value = '/images/图标.png'
}

const goBack = () => {
  router.push('/main')
}

const goToHome = () => {
  router.push('/main')
}

const goToWorkshop = () => {
  router.push('/workshop')
}

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString(currentLang.value === 'en' ? 'en-US' : 'zh-CN')
}

const loadUserData = async () => {
  try {
    // 从本地存储读取收藏数据
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    const checkIns = JSON.parse(localStorage.getItem('checkIns') || '[]')
    
    // 模拟收藏数据
    favoritesList.value = favorites.map(spotId => {
      const spot = spots.find(s => s.id === spotId)
      return spot ? {
        id: spot.id,
        name: spot.name,
        description: spot.description
      } : null
    }).filter(Boolean)
    
    historyList.value = checkIns.map(spotId => {
      const spot = spots.find(s => s.id === spotId)
      return spot ? {
        id: spot.id,
        name: spot.name,
        created_at: new Date().toISOString()
      } : null
    }).filter(Boolean)
    
    favoritesCount.value = favoritesList.value.length
    historyCount.value = historyList.value.length
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

const handleMenuClick = async (item) => {
  switch (item.id) {
    case 'favorites':
      await loadUserData()
      showFavoritesModal.value = true
      break
    case 'history':
      await loadUserData()
      showHistoryModal.value = true
      break
    case 'settings':
      alert(currentLang.value === 'en' ? 'Settings - Coming Soon!' : '设置功能 - 敬请期待！')
      break
    case 'about':
      alert(currentLang.value === 'en' 
        ? 'Zhongzhou Dream - Explore the beauty of Beijing Central Axis' 
        : '中轴织梦录 - 探索北京中轴线之美')
      break
  }
}

const clearHistory = async () => {
  if (confirm(currentLang.value === 'en' ? 'Clear all history?' : '确定清空所有历史记录？')) {
    try {
      localStorage.removeItem('checkIns')
      historyList.value = []
      historyCount.value = 0
      showHistoryModal.value = false
    } catch (error) {
      console.error('清空失败:', error)
    }
  }
}

const handleLogout = () => {
  if (confirm(currentLang.value === 'en' ? 'Are you sure to logout?' : '确定要退出登录吗？')) {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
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
  handleLogout()
}

onMounted(() => {
  isLoggedIn.value = !!localStorage.getItem('token')
  if (localStorage.getItem('user')) {
    userName.value = JSON.parse(localStorage.getItem('user')).username
  }
  loadUserData()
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
</style>
