import { configureStore } from '@reduxjs/toolkit'
import booksReducer from './booksSlice'
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
export const store = configureStore({
  reducer: {
    books: booksReducer,
    // user: userReducer,
  },
  devTools: true,
})


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;