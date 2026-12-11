import axios from 'axios'
import useAuthStore from '../store/useAuthStore.js'

export const api = axios.create({ baseURL: `${import.meta.env.VITE_API_URL || ''}/api` })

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
export const errorMessage = (error, fallback = 'Something went wrong') =>
  error?.response?.data?.details?.length
    ? error.response.data.details.join(', ')
    : error?.response?.data?.message || (error?.request ? 'Cannot reach the server' : fallback)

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
