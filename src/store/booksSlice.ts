import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit'
import { fetchBooks, NEW_ARRIVALS, type Book } from './api'
import type { RootState } from './index'

interface BooksState {
  items: Book[]
  newArrivals: Book[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  search: string
  genre: string
  onlyAvailable: boolean
}

const initialState: BooksState = {
  items: [],
  newArrivals: NEW_ARRIVALS,
  status: 'idle',
  error: null,
  search: '',
  genre: 'all',
  onlyAvailable: false,
}

export const loadBooks = createAsyncThunk<Book[]>('books/loadBooks', async () => {
  return await fetchBooks()
})

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload
    },
    setGenre: (state, action: PayloadAction<string>) => {
      state.genre = action.payload
    },
    setOnlyAvailable: (state, action: PayloadAction<boolean>) => {
      state.onlyAvailable = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadBooks.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loadBooks.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(loadBooks.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Ошибка загрузки книг'
      })
  },
})

export const { setSearch, setGenre, setOnlyAvailable } = booksSlice.actions
export default booksSlice.reducer

export const selectFilteredBooks = (state: RootState) => {
  const { items, search, genre, onlyAvailable } = state.books
  return items.filter((b) => {
    const matchesSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
    const matchesGenre = genre === 'all' || b.genre === genre
    const matchesAvailable = !onlyAvailable || b.available
    return matchesSearch && matchesGenre && matchesAvailable
  })
}

export const selectGenres = (state: RootState) => {
  const genres = new Set(state.books.items.map((b) => b.genre))
  return ['all', ...Array.from(genres)]
}

export const selectNewBooks = (state: RootState) => {
  const catalogIds = new Set(state.books.items.map((b) => b.id))
  return state.books.newArrivals
    .filter((b) => !catalogIds.has(b.id))
    .slice(0, 4)
}