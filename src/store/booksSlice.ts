import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit'
import type { Book } from '../types'

interface BooksState {
  items: Book[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  search: string
  genre: string
  onlyAvailable: boolean
}

const initialState: BooksState = {
  items: [],
  status: 'idle',
  error: null,
  search: '',
  genre: 'all',
  onlyAvailable: false,
}



export const fetchPotterBooks = createAsyncThunk<BooksState[]>(
  'books/fetchPotterBooks',
  async () => {
    const response = await fetch('https://api.potterdb.com/v1/books');
    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }

    const json = await response.json();

    return (json.data || []).map((item: any): Book => ({
      id: item.id,
      title: item.attributes.title || 'Без названия',
      author: item.attributes.author || 'Дж. К. Роулинг',
      summary: item.attributes.summary || 'Описание отсутствует.',
      cover:
        item.attributes.cover ||
        'https://via.placeholder.com/300x450?text=No+Cover',
      releaseDate: item.attributes.release_date || '',
      pages: item.attributes.pages || 0,
    })
  
  
  );
  }
);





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
      .addCase(fetchPotterBooks.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchPotterBooks.fulfilled, (state, action) => {
        state.status = 'succeeded'
        
        state.items = action.payload

        console.log(state.items, 'state.items', action.payload )
      })
      .addCase(fetchPotterBooks.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Ошибка загрузки книг'
      })
  },
})

export const { setSearch, setGenre, setOnlyAvailable } = booksSlice.actions
export default booksSlice.reducer

// export const selectFilteredBooks = (state: RootState) => {
//   const { items, search, genre, onlyAvailable } = state.books
//   return items.filter((b) => {
//     const matchesSearch =
//       b.title.toLowerCase().includes(search.toLowerCase()) ||
//       b.author.toLowerCase().includes(search.toLowerCase())
//     const matchesGenre = genre === 'all' || b.genre === genre
//     const matchesAvailable = !onlyAvailable || b.available
//     return matchesSearch && matchesGenre && matchesAvailable
//   })
// }

// export const selectGenres = (state: RootState) => {
//   const genres = new Set(state.books.items.map((b) => b.genre))
//   return ['all', ...Array.from(genres)]
// }

// export const selectNewBooks = (state: RootState) => {
//   const catalogIds = new Set(state.books.items.map((b) => b.id))
//   return state.books.newArrivals
//     .filter((b) => !catalogIds.has(b.id))
//     .slice(0, 4)
// }