<template>
  <div class="min-h-screen relative flex flex-col overflow-hidden bg-[#8B0000]">
    <div class="absolute inset-0 flex items-center justify-center">
      <div class="painting-container">
        <div class="painting-frame">
          <div class="frame-title">
            <span class="title-text">中轴织梦录</span>
          </div>
          <div class="frame-content">
            <div class="bg-painting"></div>
            <div class="form-overlay">
              <div class="bg-white/95 backdrop-blur-sm p-5 rounded-xl shadow-2xl border border-[#FFD700]/30 w-full max-w-xs">
                <form @submit.prevent="handleRegister" class="space-y-3">
                  <div>
                    <label class="block text-xs text-gray-600 mb-1">{{ t.email }}</label>
                    <input
                      v-model="form.email"
                      type="email"
                      :placeholder="t.emailPlaceholder"
                      class="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label class="block text-xs text-gray-600 mb-1">{{ t.password }}</label>
                    <div class="relative">
                      <input
                        v-model="form.password"
                        :type="showPassword ? 'text' : 'password'"
                        :placeholder="t.passwordPlaceholder"
                        class="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000]/20 transition-all pr-10"
                      />
                      <button
                        type="button"
                        @click="showPassword = !showPassword"
                        class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#8B0000]"
                      >
                        <svg v-if="showPassword" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                        </svg>
                        <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label class="block text-xs text-gray-600 mb-1">{{ t.confirmPassword }}</label>
                    <input
                      v-model="form.confirmPassword"
                      :type="showPassword ? 'text' : 'password'"
                      :placeholder="t.confirmPasswordPlaceholder"
                      class="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000]/20 transition-all"
                    />
                  </div>

                  <div v-if="errorMsg" class="text-red-500 text-xs text-center py-1.5 bg-red-50 rounded-lg">
                    {{ errorMsg }}
                  </div>

                  <button
                    type="submit"
                    :disabled="loading"
                    class="w-full py-2.5 bg-[#8B0000] text-white rounded-lg text-sm font-medium hover:bg-[#A00000] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <svg v-if="loading" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>{{ loading ? t.registering : t.register }}</span>
                  </button>
                </form>

                <div class="mt-4 text-center text-sm">
                  <span class="text-gray-500">{{ t.hasAccount }}</span>
                  <router-link to="/login" class="text-[#8B0000] font-medium hover:underline ml-1">
                    {{ t.toLogin }}
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <button @click="goBack" class="absolute top-4 left-4 z-20 p-2 rounded-full hover:bg-white/10 transition-colors">
      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { authAPI } from '../api'

const router = useRouter()
const showPassword = ref(false)
const loading = ref(false)
const errorMsg = ref('')

const form = reactive({
  email: '',
  password: '',
  confirmPassword: ''
})

const lang = localStorage.getItem('language') || 'zh'

const translations = {
  zh: {
    title: '用户注册',
    subtitle: '探索北京中轴线之美',
    email: '邮箱',
    emailPlaceholder: '请输入邮箱地址',
    password: '密码',
    passwordPlaceholder: '请输入密码（至少6位）',
    confirmPassword: '确认密码',
    confirmPasswordPlaceholder: '请再次输入密码',
    register: '立即注册',
    registering: '注册中...',
    hasAccount: '已有账号？',
    toLogin: '立即登录'
  },
  en: {
    title: 'Register',
    subtitle: 'Explore the Beauty of Beijing Central Axis',
    email: 'Email',
    emailPlaceholder: 'Enter email address',
    password: 'Password',
    passwordPlaceholder: 'Enter password (at least 6 chars)',
    confirmPassword: 'Confirm Password',
    confirmPasswordPlaceholder: 'Enter password again',
    register: 'Register',
    registering: 'Registering...',
    hasAccount: 'Already have account?',
    toLogin: 'Login now'
  }
}

const t = computed(() => translations[lang] || translations.zh)

const goBack = () => {
  router.push('/language')
}

const handleRegister = async () => {
  errorMsg.value = ''
  
  if (!form.email || !form.email.includes('@')) {
    errorMsg.value = '请输入正确的邮箱'
    return
  }
  
  if (!form.password || form.password.length < 6) {
    errorMsg.value = '密码至少6位'
    return
  }
  
  if (form.password !== form.confirmPassword) {
    errorMsg.value = '两次密码不一致'
    return
  }
  
  loading.value = true
  
  try {
    await authAPI.register({
      email: form.email,
      password: form.password,
      confirmPassword: form.confirmPassword
    })
    alert('注册成功！')
    router.push('/login')
  } catch (error) {
    errorMsg.value = error.message || '注册失败'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=ZCOOL+QingKe+HuangYou&family=ZCOOL+XiaoWei&family=Zhi+Mang+Xing&display=swap');

.painting-container {
  width: 80%;
  height: 75vh;
  position: relative;
}

.painting-frame {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #FFD700 0%, #B8860B 25%, #FFD700 50%, #B8860B 75%, #FFD700 100%);
  border-radius: 12px;
  position: relative;
  box-shadow: 
    0 0 30px rgba(255, 215, 0, 0.6),
    inset 0 0 15px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.frame-title {
  height: 25%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to bottom, rgba(139, 0, 0, 0.9), rgba(139, 0, 0, 0.7));
  border-bottom: 3px solid #FFD700;
}

.title-text {
  font-family: 'Ma Shan Zheng', 'ZCOOL QingKe HuangYou', cursive, serif;
  font-size: 5rem;
  font-weight: normal;
  color: #FFD700;
  letter-spacing: 0.8rem;
  text-shadow: 
    3px 3px 6px rgba(0, 0, 0, 0.5),
    0 0 30px rgba(255, 215, 0, 0.5);
  position: relative;
  display: inline-block;
}

.title-text::before,
.title-text::after {
  content: '✦';
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.5rem;
  color: #FFD700;
}

.title-text::before {
  left: -2.5rem;
}

.title-text::after {
  right: -2.5rem;
}

.frame-content {
  flex: 1;
  position: relative;
  overflow: hidden;
}

.bg-painting {
  position: absolute;
  inset: 0;
  background-image: url('/images/背景图片.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.form-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(139, 0, 0, 0.3);
}
</style>
