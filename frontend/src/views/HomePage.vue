<template>
  <div class="min-h-screen relative overflow-hidden">
    <div class="paper-texture"></div>
    
    <div class="page-frame">
      <div class="page-content">
        <div class="top-controls">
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
        
        <a href="/main" class="back-btn">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
          <span>返回主页</span>
        </a>
        
        <div class="title-area">
          <span class="main-title">中轴织梦录</span>
        </div>
        
        <div class="map-container">
          <div class="cloud-decoration cloud-1">☁</div>
          <div class="cloud-decoration cloud-2">☁</div>
          <div class="cloud-decoration cloud-3">☁</div>
          <div class="cloud-decoration cloud-4">☁</div>
          
          <div class="axis-line"></div>
          
          <div 
            v-for="(spot, index) in spots" 
            :key="spot.id"
            class="spot-marker"
            :style="{ left: spot.position + '%' }"
            @click="showSpotDetail(spot)"
          >
            <div class="spot-dot" :class="{ active: activeSpot === spot.id }">
              <span class="spot-number">{{ index + 1 }}</span>
            </div>
            <div class="spot-label">{{ spot.name }}</div>
            <div class="spot-icon">{{ spot.icon }}</div>
          </div>
          
          <div class="map-title">
            <span>{{ t.mapTitle }}</span>
          </div>
          
          <div class="direction-labels">
            <span class="direction">西</span>
            <span class="direction">←</span>
            <span class="direction">东</span>
          </div>
        </div>
      </div>
    </div>
    
    <nav class="bottom-nav">
      <button class="nav-item active" @click="showRealTimeGuide">
        <div class="nav-icon">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
          </svg>
        </div>
        <span class="nav-text">实时导览</span>
      </button>
      
      <button class="nav-item" @click="showVoiceGuide">
        <div class="nav-icon">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path>
          </svg>
        </div>
        <span class="nav-text">语音讲解</span>
      </button>
      
      <button class="nav-item" @click="showARGuide">
        <div class="nav-icon">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
          </svg>
        </div>
        <span class="nav-text">AR实景导览</span>
      </button>
    </nav>
    
    <transition name="fade">
      <div v-if="showDetail" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="closeDetail">
        <div class="bg-rice-paper rounded-2xl max-w-md w-full max-h-[80vh] overflow-hidden shadow-2xl border-2 border-palace-gold">
          <div class="p-4 border-b border-palace-gold/20 flex items-center justify-between">
            <h3 class="text-xl font-calligraphy text-palace-red">{{ currentSpot?.name }}</h3>
            <button @click="closeDetail" class="p-2 rounded-full hover:bg-palace-gold/10">
              <svg class="w-5 h-5 text-ink-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <div class="p-4 overflow-auto max-h-[60vh]">
            <div class="text-center mb-4">
              <span class="text-4xl">{{ currentSpot?.icon }}</span>
            </div>
            <div class="mb-4">
              <h4 class="font-semibold text-palace-red mb-2">景点介绍</h4>
              <p class="text-ink-black/80 text-sm leading-relaxed">{{ currentSpot?.description }}</p>
            </div>
            <div class="mb-4">
              <h4 class="font-semibold text-palace-red mb-2">历史沿革</h4>
              <p class="text-ink-black/80 text-sm leading-relaxed">{{ currentSpot?.history }}</p>
            </div>
            <div class="flex justify-between items-center">
              <button 
                @click="toggleFavorite" 
                class="flex items-center gap-2 px-4 py-2 rounded-full transition-colors"
                :class="isFavorited ? 'bg-palace-red text-white' : 'bg-palace-gold/20 text-palace-red'"
              >
                <span>{{ isFavorited ? '❤️' : '🤍' }}</span>
                <span>{{ isFavorited ? t.favorited : t.favorite }}</span>
              </button>
              <button 
                @click="checkIn" 
                class="px-4 py-2 rounded-full bg-gradient-to-r from-palace-red to-palace-dark text-white transition-transform hover:scale-105"
              >
                📍 打卡
              </button>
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
import { favoritesAPI, historyAPI } from '../api'

const router = useRouter()
const activeSpot = ref(null)
const showDetail = ref(false)
const currentSpot = ref(null)
const isFavorited = ref(false)
const currentLang = ref(localStorage.getItem('language') || 'zh')
const isLoggedIn = ref(!!localStorage.getItem('token'))
const userName = ref(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).username : '')

const translations = {
  zh: {
    mapTitle: '北京中轴线全景图',
    mapSubtitle: '点击景点探索中轴之美',
    clickTip: '点击景点标记查看详情',
    favorite: '收藏',
    favorited: '已收藏',
    close: '关闭',
    checkInSuccess: '打卡成功！',
    checkInFailed: '打卡失败，请重试',
    favoriteSuccess: '收藏成功',
    favoriteRemoved: '已取消收藏'
  },
  en: {
    mapTitle: 'Beijing Central Axis Map',
    mapSubtitle: 'Click to explore the beauty',
    clickTip: 'Click markers to view details',
    favorite: 'Favorite',
    favorited: 'Favorited',
    close: 'Close',
    checkInSuccess: 'Check-in successful!',
    checkInFailed: 'Check-in failed, please try again',
    favoriteSuccess: 'Added to favorites',
    favoriteRemoved: 'Removed from favorites'
  }
}

const t = computed(() => translations[currentLang.value] || translations.zh)

const spots = [
  {
    id: 1, 
    name: '钟鼓楼', 
    icon: '🔔', 
    position: 8,
    description: '钟鼓楼是北京中轴线北端的重要建筑，是明清两代的报时中心。钟楼和鼓楼前后纵置，气势雄伟，是中国古代城市钟鼓楼建筑的杰出代表。',
    history: '始建于元代，明永乐十八年（1420年）重建，清乾隆十年（1745年）再次重修。钟楼内悬有一口永乐年间铸造的大铜钟，重约63吨。'
  },
  {
    id: 2, 
    name: '万宁桥', 
    icon: '🌉', 
    position: 13,
    description: '万宁桥是北京中轴线上的重要桥梁，横跨什刹海入玉河处，是元代通惠河上的重要节点。',
    history: '始建于元代至元年间，初名海子桥，明永乐年间重建，清乾隆年间重修，是北京现存最古老的石拱桥之一。'
  },
  {
    id: 3, 
    name: '景山公园', 
    icon: '⛰️', 
    position: 18,
    description: '景山公园位于北京中轴线的中心位置，是明清两代的皇家御苑，园内的万春亭是北京城中轴线的最高点。',
    history: '景山原为元大都城内的土丘，明永乐年间堆土成山，作为皇宫的屏障。清乾隆年间在山顶建万春亭，成为北京城中轴线的标志。'
  },
  {
    id: 4, 
    name: '故宫', 
    icon: '🏛️', 
    position: 24,
    description: '故宫是中国明清两代的皇家宫殿，是世界上现存规模最大、保存最为完整的木质结构古建筑之一。',
    history: '始建于明永乐四年（1406年），永乐十八年（1420年）建成。是中国古代宫廷建筑的精华，被誉为世界五大宫之一。'
  },
  {
    id: 5, 
    name: '端门', 
    icon: '🚪', 
    position: 30,
    description: '端门是故宫的正门之一，位于天安门和午门之间，是明清两代皇帝出巡时的必经之门。',
    history: '始建于明永乐十八年（1420年），与天安门同时建成，是明清两代皇城的重要门户。'
  },
  {
    id: 6, 
    name: '天安门', 
    icon: '🏯', 
    position: 36,
    description: '天安门是北京的象征，是明清两代皇城的正门，也是中华人民共和国的象征。',
    history: '始建于明永乐十八年（1420年），初名承天门，清顺治八年（1651年）重建后改称天安门。1949年10月1日，毛泽东在此宣布中华人民共和国成立。'
  },
  {
    id: 7, 
    name: '外金水桥', 
    icon: '🌉', 
    position: 42,
    description: '外金水桥是天安门前面的五座汉白玉石桥，是明清两代皇帝进出皇城的通道。',
    history: '始建于明永乐十八年（1420年），清康熙二十九年（1690年）重建，是中国古代桥梁建筑的杰作。'
  },
  {
    id: 8, 
    name: '太庙', 
    icon: '🛕', 
    position: 48,
    description: '太庙是明清两代皇帝祭祀祖先的场所，是中国古代宗庙建筑的典范。',
    history: '始建于明永乐十八年（1420年），与故宫同时建成，是明清两代皇家祭祖的重要场所。'
  },
  {
    id: 9, 
    name: '社稷坛', 
    icon: '🏮', 
    position: 54,
    description: '社稷坛是明清两代皇帝祭祀土地神和五谷神的场所，是中国古代祭坛建筑的代表。',
    history: '始建于明永乐十八年（1420年），与故宫同时建成，是明清两代皇家祭社稷的重要场所。'
  },
  {
    id: 10, 
    name: '天安门广场', 
    icon: '🏛️', 
    position: 60,
    description: '天安门广场是世界上最大的城市广场，是中国政治和文化的中心，见证了许多重要的历史事件。',
    history: '明清时期为皇家禁地，1914年开始扩建，1949年后经过多次改造，成为现在的规模。'
  },
  {
    id: 11, 
    name: '正阳门', 
    icon: '🚪', 
    position: 66,
    description: '正阳门是北京内城的正门，是明清两代北京的重要城门之一，也是北京中轴线的重要节点。',
    history: '始建于明永乐十八年（1420年），初名丽正门，正统四年（1439年）改称正阳门，是北京内城九门中最为高大的城门。'
  },
  {
    id: 12, 
    name: '南段道路', 
    icon: '🛣️', 
    position: 72,
    description: '中轴线南段道路是北京中轴线上的重要组成部分，连接正阳门和永定门，是北京城市发展的重要轴线。',
    history: '明清时期是北京城南的重要通道，经过多次修缮和改造，现在是北京城市交通的重要组成部分。'
  },
  {
    id: 13, 
    name: '天坛', 
    icon: '⛩️', 
    position: 78,
    description: '天坛是明清两代皇帝祭天、祈求五谷丰登的场所，是中国古代祭祀建筑的杰出代表。',
    history: '始建于明永乐十八年（1420年），清乾隆年间扩建，是中国现存最大的古代祭祀性建筑群。'
  },
  {
    id: 14, 
    name: '先农坛', 
    icon: '🌾', 
    position: 84,
    description: '先农坛是明清两代皇帝祭祀先农神、举行亲耕仪式的场所，是中国古代农业文化的重要象征。',
    history: '始建于明永乐十八年（1420年），与天坛同时建成，是明清两代皇家祭先农的重要场所。'
  },
  {
    id: 15, 
    name: '永定门', 
    icon: '🏯', 
    position: 90,
    description: '永定门是北京外城的正门，是北京中轴线南端的重要节点，见证了北京城市的发展变迁。',
    history: '始建于明嘉靖三十二年（1553年），清乾隆年间重建，2004年复建，是北京外城七门中最大的城门。'
  }
]

const handleGoBack = () => {
  console.log('返回主页点击')
  router.push('/main')
}

const goBackToMain = () => {
  console.log('返回主页按钮点击')
  router.push('/main')
}

const showSpotDetail = (spot) => {
  activeSpot.value = spot.id
  currentSpot.value = spot
  isFavorited.value = checkIfFavorited(spot.id)
  showDetail.value = true
}

const closeDetail = () => {
  showDetail.value = false
  activeSpot.value = null
  currentSpot.value = null
}

const checkIfFavorited = (spotId) => {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  return favorites.includes(spotId)
}

const toggleFavorite = async () => {
  if (!currentSpot.value) return
  
  try {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    const spotId = currentSpot.value.id
    
    if (isFavorited.value) {
      const updatedFavorites = favorites.filter(id => id !== spotId)
      localStorage.setItem('favorites', JSON.stringify(updatedFavorites))
      isFavorited.value = false
      alert(t.value.favoriteRemoved)
    } else {
      favorites.push(spotId)
      localStorage.setItem('favorites', JSON.stringify(favorites))
      isFavorited.value = true
      alert(t.value.favoriteSuccess)
    }
  } catch (error) {
    console.error('操作失败:', error)
  }
}

const checkIn = async () => {
  if (!currentSpot.value) return
  
  try {
    const checkIns = JSON.parse(localStorage.getItem('checkIns') || '[]')
    const spotId = currentSpot.value.id
    
    if (!checkIns.includes(spotId)) {
      checkIns.push(spotId)
      localStorage.setItem('checkIns', JSON.stringify(checkIns))
      alert(t.value.checkInSuccess)
    } else {
      alert('您已经打卡过这个景点了！')
    }
  } catch (error) {
    console.error('打卡失败:', error)
    alert(t.value.checkInFailed)
  }
}

const showRealTimeGuide = () => {
  alert('实时导览功能开发中...')
}

const showVoiceGuide = () => {
  alert('语音讲解功能开发中...')
}

const showARGuide = () => {
  alert('AR实景导览功能开发中...')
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
@import url('https://fonts.googleapis.com/css2?family=ZCOOL+QingKe+HuangYou&family=ZCOOL+XiaoWei&family=Ma+Shan+Zheng&display=swap');

:root {
  --palace-red: #C41E3A;
  --palace-gold: #FFD700;
  --palace-dark: #8B0000;
  --rice-paper: #F5F0E6;
  --ink-black: #333333;
}

.paper-texture {
  position: fixed;
  inset: 0;
  background: 
    url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E"),
    url('/images/背景图片.png') center/cover no-repeat;
  z-index: 0;
}

.page-frame {
  position: fixed;
  inset: 0;
  overflow: hidden;
  z-index: 1;
  background: transparent;
}

.page-content {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  padding: 20px;
  padding-bottom: 100px;
}

.top-controls {
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 16px;
  z-index: 100;
}

.language-switch {
  display: flex;
  gap: 8px;
  background: rgba(255, 255, 255, 0.9);
  padding: 4px;
  border-radius: 20px;
  border: 2px solid var(--palace-gold);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.language-switch button {
  background: none;
  border: none;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--palace-red);
  cursor: pointer;
  transition: all 0.3s ease;
}

.language-switch button.active {
  background: linear-gradient(135deg, var(--palace-red), #E94B6A);
  color: var(--palace-gold);
  box-shadow: 0 2px 8px rgba(196, 30, 58, 0.4);
}

.user-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.login-btn {
  background: linear-gradient(135deg, var(--palace-gold), #DAA520);
  border: none;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--palace-dark);
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.login-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.4);
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.9);
  padding: 8px 16px;
  border-radius: 20px;
  border: 2px solid var(--palace-gold);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.user-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--palace-red);
  white-space: nowrap;
}

.logout-btn {
  background: linear-gradient(135deg, var(--palace-red), #E94B6A);
  border: none;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--palace-gold);
  cursor: pointer;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 2px 8px rgba(196, 30, 58, 0.4);
}

.back-btn {
  position: absolute;
  top: 16px;
  left: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  color: var(--palace-red);
  font-size: 0.875rem;
  font-weight: 600;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  z-index: 100;
  transition: all 0.3s ease;
  cursor: pointer;
  user-select: none;
}

.back-btn:hover {
  background: white;
  transform: scale(1.05);
}

.back-btn:active {
  transform: scale(0.95);
}

.title-area {
  text-align: center;
  padding-top: 10px;
  position: relative;
  z-index: 10;
}

.main-title {
  font-family: 'Ma Shan Zheng', 'ZCOOL QingKe HuangYou', cursive, serif;
  font-size: 3.5rem;
  font-weight: normal;
  color: var(--palace-gold);
  letter-spacing: 0.8rem;
  text-shadow: 
    3px 3px 6px rgba(0, 0, 0, 0.5),
    0 0 30px rgba(255, 215, 0, 0.5);
  position: relative;
  display: inline-block;
}

.main-title::before,
.main-title::after {
  content: '✦';
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.5rem;
  color: var(--palace-gold);
}

.main-title::before {
  left: -2.5rem;
}

.main-title::after {
  right: -2.5rem;
}

.map-container {
  flex: 1;
  position: relative;
  margin: 20px auto;
  width: 83.333%; /* 5/6宽度 */
  max-width: 1000px;
  height: 50%;
  background: transparent;
  overflow: hidden;
}

.cloud-decoration {
  position: absolute;
  font-size: 2rem;
  color: rgba(255, 215, 0, 0.3);
  animation: float 6s ease-in-out infinite;
  pointer-events: none;
}

.cloud-1 { top: 5%; left: 5%; animation-delay: 0s; }
.cloud-2 { top: 15%; right: 8%; animation-delay: 1.5s; }
.cloud-3 { bottom: 20%; left: 8%; animation-delay: 3s; }
.cloud-4 { bottom: 10%; right: 5%; animation-delay: 4.5s; }

@keyframes float {
  0%, 100% { transform: translateY(0) scale(1); opacity: 0.3; }
  50% { transform: translateY(-10px) scale(1.1); opacity: 0.5; }
}

.axis-line {
  position: absolute;
  top: 50%;
  left: 5%;
  right: 5%;
  height: 3px;
  background: linear-gradient(to right, 
    transparent,
    rgba(255, 215, 0, 0.8) 10%,
    rgba(255, 215, 0, 0.8) 90%,
    transparent
  );
  transform: translateY(-50%);
}

.axis-line::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 8px;
  transform: translateY(-50%);
  background: linear-gradient(to right,
    transparent,
    rgba(255, 215, 0, 0.2) 10%,
    rgba(255, 215, 0, 0.2) 90%,
    transparent
  );
}

.spot-marker {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
}

.spot-marker:hover {
  transform: translateY(-50%) scale(1.1);
}

.spot-marker:nth-child(odd) {
  flex-direction: column;
  margin-top: -60px;
}

.spot-marker:nth-child(even) {
  flex-direction: column-reverse;
  margin-top: 60px;
}

.spot-dot {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--palace-red), #E94B6A);
  border: 3px solid var(--palace-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 
    0 0 15px rgba(255, 215, 0, 0.5),
    inset 0 2px 4px rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
  position: relative;
}

.spot-dot::after {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 2px dashed rgba(255, 215, 0, 0.4);
  animation: rotate 10s linear infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.spot-dot.active,
.spot-marker:hover .spot-dot {
  transform: scale(1.2);
  box-shadow: 
    0 0 25px rgba(255, 215, 0, 0.8),
    inset 0 2px 4px rgba(255, 255, 255, 0.3);
}

.spot-number {
  color: var(--palace-gold);
  font-size: 0.875rem;
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
}

.spot-label {
  background: rgba(255, 255, 255, 0.95);
  padding: 6px 12px;
  border-radius: 20px;
  font-family: 'ZCOOL XiaoWei', serif;
  font-size: 0.75rem;
  color: var(--palace-red);
  font-weight: bold;
  border: 2px solid var(--palace-gold);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  white-space: nowrap;
  max-width: 100px;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
}

.spot-icon {
  font-size: 1.5rem;
  filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.3));
  margin: 4px 0;
}

.map-title {
  position: absolute;
  top: 15px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, rgba(196, 30, 58, 0.9), rgba(233, 75, 106, 0.9));
  padding: 8px 24px;
  border-radius: 20px;
  border: 2px solid var(--palace-gold);
}

.map-title span {
  font-family: 'ZCOOL XiaoWei', serif;
  font-size: 0.875rem;
  color: var(--palace-gold);
  letter-spacing: 0.2rem;
}

.direction-labels {
  position: absolute;
  top: 15px;
  right: 15px;
  display: flex;
  gap: 8px;
}

.direction {
  font-family: 'ZCOOL XiaoWei', serif;
  font-size: 0.75rem;
  color: rgba(255, 215, 0, 0.7);
}

.bottom-nav {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 16px;
  z-index: 50;
}

.nav-item {
  background: linear-gradient(135deg, #F5F0E6, #EDE4D3);
  border: 3px solid var(--palace-gold);
  border-radius: 20px;
  padding: 12px 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 
    0 4px 15px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
  position: relative;
  min-width: 90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.nav-item:hover {
  transform: translateY(-5px);
  box-shadow: 
    0 6px 20px rgba(0, 0, 0, 0.4),
    0 0 15px rgba(255, 215, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
  border-color: #FFD700;
}

.nav-item.active {
  background: linear-gradient(135deg, var(--palace-red), #E94B6A);
  border-color: var(--palace-gold);
  box-shadow: 
    0 6px 20px rgba(196, 30, 58, 0.4),
    0 0 20px rgba(255, 215, 0, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.nav-item.active .nav-text {
  color: var(--palace-gold);
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
}

.nav-item.active .nav-icon {
  color: var(--palace-gold);
}

.nav-icon {
  font-size: 1.5rem;
  color: #8B4513;
}

.nav-item.active .nav-icon {
  color: var(--palace-gold);
}

.nav-text {
  font-family: 'ZCOOL XiaoWei', 'Ma Shan Zheng', serif;
  font-size: 0.875rem;
  color: #8B4513;
  font-weight: bold;
}

.nav-item.active .nav-text {
  color: var(--palace-gold);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
