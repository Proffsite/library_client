// import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// export interface User {
//   name: string
//   email: string
//   phone?: string
//   birthDate?: string
//   cardNumber?: string
//   avatar?: string
// }

// interface UserState {
//   user: User | null
// }

// const loadUser = (): User | null => {
//   try {
//     const raw = localStorage.getItem('library_user')
//     return raw ? JSON.parse(raw) : null
//   } catch {
//     return null
//   }
// }

// const initialState: UserState = {
//   user: loadUser(),
// }

// const userSlice = createSlice({
//   name: 'user',
//   initialState,
//   reducers: {
//     register: (state, action: PayloadAction<User>) => {
//       state.user = action.payload
//       localStorage.setItem('library_user', JSON.stringify(action.payload))
//     },
//     login: (state, action: PayloadAction<User>) => {
//       state.user = action.payload
//       localStorage.setItem('library_user', JSON.stringify(action.payload))
//     },
//     logout: (state) => {
//       state.user = null
//       localStorage.removeItem('library_user')
//     },
//     updateProfile: (state, action: PayloadAction<Partial<User>>) => {
//       if (state.user) {
//         state.user = { ...state.user, ...action.payload }
//         localStorage.setItem('library_user', JSON.stringify(state.user))
//       }
//     },
//     updateAvatar: (state, action: PayloadAction<string>) => {
//       if (state.user) {
//         state.user.avatar = action.payload
//         localStorage.setItem('library_user', JSON.stringify(state.user))
//       }
//     },
//   },
// })

// export const { register, login, logout, updateProfile, updateAvatar } = userSlice.actions
// export default userSlice.reducer