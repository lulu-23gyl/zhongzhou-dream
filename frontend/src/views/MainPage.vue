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
          >
            <div class="spot-dot" :class="{ active: activeSpot === spot.id }">
              <span class="spot-number">{{ index + 1 }}</span>
            </div>
            <div class="spot-label">{{ spot.name }}</div>
            <div class="spot-icon">{{ spot.icon }}</div>
          </div>
          
          <div class="map-title">
            <span>北京中轴线全景图</span>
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
      <button @click="goToHome" class="nav-btn" :class="{ active: true }">
        <div class="btn-frame">
          <div class="btn-content">
            <div class="btn-icon">🏠</div>
            <span class="btn-text">首页</span>
          </div>
        </div>
      </button>
      
      <button @click="goToWorkshop" class="nav-btn">
        <div class="btn-frame">
          <div class="btn-content">
            <div class="btn-icon">🎨</div>
            <span class="btn-text">织梦工坊</span>
          </div>
        </div>
      </button>
      
      <button @click="goToProfile" class="nav-btn">
        <div class="btn-frame">
          <div class="btn-content">
            <div class="btn-icon">👤</div>
            <span class="btn-text">我的</span>
          </div>
        </div>
      </button>
    </nav>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeSpot = ref(null)
const currentLang = ref(localStorage.getItem('language') || 'zh')
const isLoggedIn = ref(!!localStorage.getItem('token'))
const userName = ref(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).username : '')

const spots = [
  { id: 1, name: '钟鼓楼', icon: '🔔', position: 8 },
  { id: 2, name: '万宁桥', icon: '🌉', position: 13 },
  { id: 3, name: '景山公园', icon: '⛰️', position: 18 },
  { id: 4, name: '故宫', icon: '🏛️', position: 24 },
  { id: 5, name: '端门', icon: '🚪', position: 30 },
  { id: 6, name: '天安门', icon: '🏯', position: 36 },
  { id: 7, name: '外金水桥', icon: '🌉', position: 42 },
  { id: 8, name: '太庙', icon: '🛕', position: 48 },
  { id: 9, name: '社稷坛', icon: '🏮', position: 54 },
  { id: 10, name: '天安门广场', icon: '🏛️', position: 60 },
  { id: 11, name: '正阳门', icon: '🚪', position: 66 },
  { id: 12, name: '南段道路', icon: '🛣️', position: 72 },
  { id: 13, name: '天坛', icon: '⛩️', position: 78 },
  { id: 14, name: '先农坛', icon: '🌾', position: 84 },
  { id: 15, name: '永定门', icon: '🏯', position: 90 }
]

const goToHome = () => {
  router.push('/home')
}

const goToWorkshop = () => {
  router.push('/workshop')
}

const goToProfile = () => {
  router.push('/profile')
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

.paper-texture {
  position: fixed;
  inset: 0;
  background: 
    url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E"),
    url('/images/背景图片.png') center/cover no-repeat,
    linear-gradient(to bottom, #C41E3A 0%, #C41E3A 35%, #E94B6A 45%, #FF7F00 50%, #FFC107 55%, #FFD700 65%, #FFD700 100%);
  z-index: 0;
}

.page-frame {
  position: fixed;
  inset: 12px;
  border: 5px solid transparent;
  border-image: linear-gradient(135deg, #FFD700, #B8860B, #FFD700, #DAA520, #FFD700) 1;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 
    0 0 30px rgba(255, 215, 0, 0.4),
    inset 0 0 50px rgba(139, 0, 0, 0.2);
  z-index: 1;
  background: linear-gradient(to bottom, 
    rgba(196, 30, 58, 0.6) 0%, 
    rgba(196, 30, 58, 0.55) 35%,
    rgba(233, 75, 106, 0.5) 45%,
    rgba(255, 127, 0, 0.45) 50%,
    rgba(255, 193, 7, 0.5) 55%,
    rgba(255, 215, 0, 0.55) 65%,
    rgba(255, 215, 0, 0.6) 100%
  );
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
  border: 2px solid #FFD700;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.language-switch button {
  background: none;
  border: none;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #C41E3A;
  cursor: pointer;
  transition: all 0.3s ease;
}

.language-switch button.active {
  background: linear-gradient(135deg, #C41E3A, #E94B6A);
  color: #FFD700;
  box-shadow: 0 2px 8px rgba(196, 30, 58, 0.4);
}

.user-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.login-btn {
  background: linear-gradient(135deg, #FFD700, #DAA520);
  border: none;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #8B0000;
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
  border: 2px solid #FFD700;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.user-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: #C41E3A;
  white-space: nowrap;
}

.logout-btn {
  background: linear-gradient(135deg, #C41E3A, #E94B6A);
  border: none;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #FFD700;
  cursor: pointer;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 2px 8px rgba(196, 30, 58, 0.4);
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
  color: #FFD700;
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
  color: #FFD700;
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
  width: 80%;
  max-width: 900px;
  height: 50%;
  background: 
    url('/images/背景图片.png') center/cover no-repeat,
    linear-gradient(to right, 
      rgba(245, 240, 230, 0.15),
      rgba(245, 240, 230, 0.1)
    );
  border-radius: 20px;
  border: 3px solid rgba(255, 215, 0, 0.5);
  box-shadow: 
    inset 0 0 30px rgba(255, 215, 0, 0.1),
    0 10px 40px rgba(0, 0, 0, 0.3);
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
  background: linear-gradient(135deg, #C41E3A, #E94B6A);
  border: 3px solid #FFD700;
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
  color: #FFD700;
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
  color: #C41E3A;
  font-weight: bold;
  border: 2px solid #FFD700;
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
  border: 2px solid #FFD700;
}

.map-title span {
  font-family: 'ZCOOL XiaoWei', serif;
  font-size: 0.875rem;
  color: #FFD700;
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

.nav-btn {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.nav-btn:hover {
  transform: translateY(-5px);
}

.btn-frame {
  background: linear-gradient(135deg, #F5F0E6, #EDE4D3);
  padding: 3px;
  border-radius: 16px;
  box-shadow: 
    0 4px 15px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
  position: relative;
}

.btn-frame::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 16px;
  border: 2px solid #DAA520;
  pointer-events: none;
}

.btn-frame::after {
  content: '';
  position: absolute;
  top: 4px;
  left: 4px;
  right: 4px;
  height: 50%;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.3), transparent);
  border-radius: 12px 12px 0 0;
  pointer-events: none;
}

.btn-content {
  background: linear-gradient(to bottom, #FFF8E7, #F5ECD7);
  padding: 12px 20px;
  border-radius: 13px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 70px;
}

.nav-btn.active .btn-content {
  background: linear-gradient(135deg, #C41E3A, #E94B6A);
}

.nav-btn.active .btn-frame::before {
  border-color: #FFD700;
  box-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
}

.btn-icon {
  font-size: 1.5rem;
}

.btn-text {
  font-family: 'ZCOOL XiaoWei', 'Ma Shan Zheng', serif;
  font-size: 0.875rem;
  color: #8B4513;
  font-weight: bold;
}

.nav-btn.active .btn-text {
  color: #FFD700;
}
</style>
