import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import booksReducer from './booksSlice'
import catalogReducer from '../features/catalog/catalogSlice'
import userReducer from '../features/user/userSlice'

export const store = configureStore({
  reducer: {
    books: booksReducer,
    catalog: catalogReducer,
    user: userReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()