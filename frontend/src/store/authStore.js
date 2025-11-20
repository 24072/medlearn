import { create } from 'zustand'

export const authStore = create((set) => ({
  token: localStorage.getItem('token') || null,
  user: null,
  isLoading: false,
  error: null,

  setToken: (token) => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
    set({ token })
  },

  setUser: (user) => set({ user }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  login: async (email, password) => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()
      if (data.success) {
        set({ token: data.token, user: data.user, isLoading: false })
        localStorage.setItem('token', data.token)
        return data
      } else {
        set({ error: data.message, isLoading: false })
        return data
      }
    } catch (error) {
      set({ error: error.message, isLoading: false })
      return { success: false, message: error.message }
    }
  },

  signup: async (name, email, password, role) => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      })
      const data = await response.json()
      if (data.success) {
        set({ token: data.token, user: data.user, isLoading: false })
        localStorage.setItem('token', data.token)
        return data
      } else {
        set({ error: data.message, isLoading: false })
        return data
      }
    } catch (error) {
      set({ error: error.message, isLoading: false })
      return { success: false, message: error.message }
    }
  },

  logout: () => {
    set({ token: null, user: null })
    localStorage.removeItem('token')
  }
}))
