import axios from 'axios'
import useAuthStore from '../store/useAuthStore.js'

// In development the Vite proxy forwards /api to localhost:8080, so VITE_API_URL is empty.
// In production (Vercel) set VITE_API_URL to the backend address, e.g. https://routeiq-api.onrender.com
export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

export const api = axios.create({ baseURL: `${API_URL}/api` })

// Attach the JWT to every request.
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// If the server says "not logged in" (expired or invalid token), clear the session.
// ProtectedRoute then sends the user to /login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginCall = error.config?.url?.includes('/auth/login')
    if (error.response?.status === 401 && !isLoginCall) {
      useAuthStore.getState().clear()
    }
    return Promise.reject(error)
  }
)

/** Turns an axios error into a message a person can read. */
export const errorMessage = (error, fallback = 'Something went wrong') => {
  const data = error?.response?.data
  if (data?.details?.length) return data.details.join(', ')
  if (data?.message) return data.message
  if (error?.response) return `Server returned ${error.response.status}. Check the API address and server logs.`
  if (error?.request) return 'Cannot reach the server'
  return fallback
}

// ---- auth ----
export const login = (email, password) =>
  api.post('/auth/login', { email, password }).then((r) => r.data)

export const getMe = () => api.get('/auth/me').then((r) => r.data)

// ---- orders (existing) ----
export const getOrders = (status) =>
  api.get('/orders', { params: status ? { status } : {} }).then((r) => r.data)

export const createOrder = (order) => api.post('/orders', order).then((r) => r.data)

export const changeOrderStatus = (id, status, note) =>
  api.post(`/orders/${id}/status`, { status, note }).then((r) => r.data)

// ---- depots (warehouses) ----
export const getDepots = () => api.get('/depots').then((r) => r.data)