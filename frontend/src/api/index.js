import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error)
)

api.interceptors.response.use(
  response => response.data,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error.response?.data || error)
  }
)

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getInfo: () => api.get('/auth/info'),
  updateInfo: (data) => api.put('/auth/info', data)
}

export const attractionsAPI = {
  getList: (lang) => api.get(`/attractions/list?lang=${lang || 'zh'}`),
  getDetail: (id, lang) => api.get(`/attractions/${id}?lang=${lang || 'zh'}`)
}

export const favoritesAPI = {
  add: (attractionId) => api.post('/favorites/add', { attractionId }),
  remove: (attractionId) => api.delete('/favorites/remove', { data: { attractionId } }),
  list: (lang) => api.get(`/favorites/list?lang=${lang || 'zh'}`),
  check: (attractionId) => api.get(`/favorites/check/${attractionId}`)
}

export const historyAPI = {
  list: (lang) => api.get(`/history/list?lang=${lang || 'zh'}`),
  clear: () => api.delete('/history/clear')
}

export default api
