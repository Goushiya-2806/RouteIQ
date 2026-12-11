import { create } from 'zustand'

let nextId = 0

const useToastStore = create((set, get) => ({
  toasts: [],
  push: (type, message) => {
    const id = ++nextId
    set((s) => ({ toasts: [...s.toasts, { id, type, message }] }))
    setTimeout(() => get().dismiss(id), 4000)
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))

/** Use anywhere: toast.success('Saved'), toast.error('Failed') */
export const toast = {
  success: (message) => useToastStore.getState().push('success', message),
  error: (message) => useToastStore.getState().push('error', message),
}

export default useToastStore
