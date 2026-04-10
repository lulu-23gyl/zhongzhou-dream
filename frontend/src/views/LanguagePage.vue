<template>
  <div class="min-h-screen bg-paper relative overflow-hidden flex flex-col" :class="{ 'rtl': isRTL }">
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-10 left-10 text-6xl text-palace-gold">☁</div>
      <div class="absolute top-20 right-20 text-4xl text-palace-gold">☁</div>
      <div class="absolute bottom-20 left-20 text-5xl text-palace-gold">☁</div>
      <div class="absolute bottom-10 right-10 text-3xl text-palace-gold">☁</div>
    </div>

    <div class="flex-1 flex flex-col items-center justify-center px-4 py-8 relative z-10">
      <div class="text-center mb-12">
        <h1 class="text-5xl md:text-7xl font-calligraphy text-palace-red mb-4 tracking-wider">
          中轴织梦录
        </h1>
        <div class="w-32 h-1 bg-gradient-to-r from-palace-gold to-palace-red mx-auto mb-4"></div>
        <p class="text-palace-gold text-lg tracking-widest">{{ t.subtitle }}</p>
      </div>

      <div class="w-full max-w-4xl mb-8">
        <h2 class="text-xl text-ink-black text-center mb-6 font-semibold">{{ t.selectLanguage }}</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            v-for="lang in languages"
            :key="lang.code"
            @click="selectLanguage(lang.code)"
            class="language-btn group relative p-4 rounded-xl transition-all duration-300"
            :class="[
              selectedLang === lang.code 
                ? 'bg-gradient-to-br from-palace-red to-palace-dark text-white shadow-xl scale-105' 
                : 'bg-rice-paper border-2 border-palace-gold/50 text-ink-black hover:border-palace-gold hover:shadow-lg'
            ]"
          >
            <div class="text-3xl mb-2">{{ lang.flag }}</div>
            <div class="font-semibold">{{ lang.nativeName }}</div>
            <div class="text-xs opacity-70 mt-1">{{ lang.name }}</div>
            <div
              v-if="selectedLang === lang.code"
              class="absolute -top-1 -right-1 w-6 h-6 bg-palace-gold rounded-full flex items-center justify-center"
            >
              <span class="text-white text-sm">✓</span>
            </div>
          </button>
        </div>
      </div>

      <button
        @click="confirmSelection"
        class="btn-primary text-lg px-12 py-4 rounded-full flex items-center gap-2"
        :disabled="!selectedLang"
        :class="{ 'opacity-50 cursor-not-allowed': !selectedLang }"
      >
        <span>{{ t.confirm }}</span>
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const selectedLang = ref('zh')

const languages = [
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳', rtl: false },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', rtl: false },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', rtl: false },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷', rtl: false },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', rtl: false },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺', rtl: false },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', rtl: false },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', rtl: true }
]

const translations = {
  zh: {
    subtitle: '北京中轴线文化探索之旅',
    selectLanguage: '请选择您的语言',
    confirm: '确认选择'
  },
  en: {
    subtitle: 'Beijing Central Axis Cultural Journey',
    selectLanguage: 'Please select your language',
    confirm: 'Confirm'
  },
  ja: {
    subtitle: '北京中軸線文化探索の旅',
    selectLanguage: '言語を選択してください',
    confirm: '確認'
  },
  ko: {
    subtitle: '베이징 중심축 문화 탐험 여행',
    selectLanguage: '언어를 선택하세요',
    confirm: '확인'
  },
  fr: {
    subtitle: 'Voyage culturel sur l\'axe central de Pékin',
    selectLanguage: 'Veuillez sélectionner votre langue',
    confirm: 'Confirmer'
  },
  ru: {
    subtitle: 'Культурное путешествие по центральной оси Пекина',
    selectLanguage: 'Пожалуйста, выберите язык',
    confirm: 'Подтвердить'
  },
  es: {
    subtitle: 'Viaje cultural por el eje central de Pekín',
    selectLanguage: 'Por favor seleccione su idioma',
    confirm: 'Confirmar'
  },
  ar: {
    subtitle: 'رحلة ثقافية على المحور المركزي لبكين',
    selectLanguage: 'الرجاء اختيار لغتك',
    confirm: 'تأكيد'
  }
}

const t = computed(() => translations[selectedLang.value] || translations.zh)
const isRTL = computed(() => {
  const lang = languages.find(l => l.code === selectedLang.value)
  return lang?.rtl || false
})

const selectLanguage = (code) => {
  selectedLang.value = code
}

const confirmSelection = () => {
  if (!selectedLang.value) return
  
  localStorage.setItem('language', selectedLang.value)
  document.documentElement.dir = isRTL.value ? 'rtl' : 'ltr'
  
  const token = localStorage.getItem('token')
  if (token) {
    router.push('/home')
  } else {
    router.push('/login')
  }
}
</script>

<style scoped>
.language-btn {
  backdrop-filter: blur(10px);
}

.language-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 2px;
  background: linear-gradient(135deg, #D4AF37, #C8102E);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.3s;
}

.language-btn:hover::before,
.language-btn.selected::before {
  opacity: 1;
}
</style>
