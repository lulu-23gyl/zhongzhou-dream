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
        <div class="scroll-bg mx-4 my-6 p-6 rounded-lg min-h-[calc(100vh-200px)]">
          <div class="text-center mb-8">
            <div class="w-20 h-20 rounded-full bg-gradient-to-br from-palace-red to-palace-dark flex items-center justify-center shadow-lg mx-auto mb-4">
              <span class="text-4xl">🎮</span>
            </div>
            <h2 class="text-2xl font-calligraphy text-palace-red mb-2">{{ t.storyTitle }}</h2>
            <p class="text-ink-black/70 text-sm">{{ t.storySubtitle }}</p>
          </div>

          <div class="space-y-6">
            <div class="story-panel">
              <div class="story-scene">
                <div class="scene-image">
                  <span class="text-6xl">🏯</span>
                </div>
                <div class="scene-content">
                  <h3 class="text-lg font-calligraphy text-palace-red mb-2">{{ t.scene1Title }}</h3>
                  <p class="text-ink-black/80 leading-relaxed text-sm">{{ t.scene1Content }}</p>
                </div>
              </div>
            </div>

            <div class="story-panel">
              <div class="story-scene">
                <div class="scene-image">
                  <span class="text-6xl">👑</span>
                </div>
                <div class="scene-content">
                  <h3 class="text-lg font-calligraphy text-palace-red mb-2">{{ t.scene2Title }}</h3>
                  <p class="text-ink-black/80 leading-relaxed text-sm">{{ t.scene2Content }}</p>
                </div>
              </div>
            </div>

            <div class="story-panel">
              <div class="story-scene">
                <div class="scene-image">
                  <span class="text-6xl">📜</span>
                </div>
                <div class="scene-content">
                  <h3 class="text-lg font-calligraphy text-palace-red mb-2">{{ t.scene3Title }}</h3>
                  <p class="text-ink-black/80 leading-relaxed text-sm">{{ t.scene3Content }}</p>
                </div>
              </div>
            </div>

            <div class="story-choices">
              <h3 class="text-center font-calligraphy text-palace-red mb-4">{{ t.choosePath }}</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button @click="selectChoice(1)" class="choice-btn">
                  <span class="text-2xl mb-2">🔍</span>
                  <span>{{ t.choice1 }}</span>
                </button>
                <button @click="selectChoice(2)" class="choice-btn">
                  <span class="text-2xl mb-2">🗣️</span>
                  <span>{{ t.choice2 }}</span>
                </button>
              </div>
            </div>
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
    title: '副本体验',
    storyTitle: '时空织梦者',
    storySubtitle: '穿越700年，揭开中轴线的秘密',
    scene1Title: '第一章：神秘的召唤',
    scene1Content: '你站在故宫午门前，手中紧握着一枚古老的金色织梦梭。夕阳西下，宫殿的琉璃瓦闪烁着神秘的光芒。突然间，天空中出现一道裂缝，一股强大的力量将你吸入其中...',
    scene2Title: '第二章：大明的召见',
    scene2Content: '当你再次睁开眼睛，发现自己身处明朝永乐年间的紫禁城。永乐大帝正站在太和殿前，注视着你手中的织梦梭。"年轻人，你就是传说中的织梦者吗？"他的声音如洪钟般响起。',
    scene3Title: '第三章：使命的传承',
    scene3Content: '原来，北京中轴线是一条贯穿时空的龙脉。从元朝到明清，每一代都有织梦者守护着这条龙脉的和谐。现在，这个使命传到了你的肩上...',
    choosePath: '请选择你的道路',
    choice1: '探索龙脉的秘密',
    choice2: '与永乐帝对话'
  },
  en: {
    title: 'Dungeon Experience',
    storyTitle: 'The Time Weaver',
    storySubtitle: 'Travel through 700 years, uncover the secrets of the Central Axis',
    scene1Title: 'Chapter 1: The Mysterious Call',
    scene1Content: 'You stand before the Meridian Gate of the Forbidden City, clutching an ancient golden dream shuttle. As the sun sets, the glazed tiles of the palace shimmer with mysterious radiance. Suddenly, a crack appears in the sky, and a powerful force pulls you in...',
    scene2Title: 'Chapter 2: The Imperial Audience',
    scene2Content: 'When you open your eyes again, you find yourself in the Forbidden City during the Ming Dynasty. Emperor Yongle stands before the Hall of Supreme Harmony, gazing at the dream shuttle in your hand. "Young one, are you the legendary Dream Weaver?" his voice resounds like a great bell.',
    scene3Title: 'Chapter 3: The Legacy',
    scene3Content: 'It turns out that Beijing Central Axis is a dragon vein that runs through time and space. From the Yuan Dynasty to the Ming and Qing Dynasties, Dream Weavers have guarded the harmony of this vein. Now, this mission passes to you...',
    choosePath: 'Choose Your Path',
    choice1: 'Explore the Dragon Vein Secrets',
    choice2: 'Speak with Emperor Yongle'
  }
}

const t = computed(() => translations[currentLang.value] || translations.zh)

const goBack = () => {
  router.push('/workshop')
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

const selectChoice = (choice) => {
  alert(currentLang.value === 'en' 
    ? `You selected choice ${choice}! This story continues...` 
    : `你选择了选项${choice}！剧情继续发展中...`)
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

.story-panel {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, rgba(245, 240, 230, 0.6) 100%);
  border: 2px solid var(--palace-gold);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.story-scene {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.scene-image {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, var(--palace-red), var(--palace-dark));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(196, 30, 58, 0.3);
}

.scene-content {
  flex: 1;
}

.story-choices {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 2px dashed var(--palace-gold);
}

.choice-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.3) 0%, rgba(218, 165, 32, 0.3) 100%);
  border: 2px solid var(--palace-gold);
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  color: var(--palace-red);
}

.choice-btn:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.4);
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.5) 0%, rgba(218, 165, 32, 0.5) 100%);
}
</style>
