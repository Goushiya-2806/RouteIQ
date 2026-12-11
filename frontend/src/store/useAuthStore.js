import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Keeps the JWT and the logged-in user. "persist" saves them in localStorage so a page refresh
// does not log you out. (For a bank you would use httpOnly cookies; for this project this is fine.)
const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      setSession: (token, user) => set({ token, user }),
      clear: () => set({ token: null, user: null }),
    }),
    { name: 'routeiq-auth' }
  )
)

export const homeFor = (role) => (role === 'DRIVER' ? '/driver' : '/dispatcher')

export default useAuthStore
