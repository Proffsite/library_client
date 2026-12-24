import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface User {
  name: string
  email: string
  phone?: string
  birthDate?: string
  avatar?: string
}

interface UserState {
  user: User | null
}

const STORAGE_KEY = 'library_user'

const loadUser = (): User | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const initialState: UserState = {
  user: loadUser(),
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    register: (state, action: PayloadAction<User>) => {
      state.user = action.payload
      localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload))
    },
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload
      localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload))
    },
    logout: (state) => {
      state.user = null
      localStorage.removeItem(STORAGE_KEY)
    },
    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.user))
      }
    },
    updateAvatar: (state, action: PayloadAction<string>) => {
      if (state.user) {
        state.user.avatar = action.payload
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.user))
      }
    },
  },
})

export const { register, login, logout, updateProfile, updateAvatar } = userSlice.actions
export default userSlice.reducer