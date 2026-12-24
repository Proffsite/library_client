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

export interface GutendexPerson {
  name: string;
  birth_year: number | null;
  death_year: number | null;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  summary: string;
  cover: string;
  releaseDate: string;
  pages: number;
}

const initialState: BooksState = {
  items: [],
  status: 'idle',
  error: null,
  search: '',
  genre: 'all',
  onlyAvailable: false,
}

export interface GutendexBook {
  id: number;
  title: string;
  authors: GutendexPerson[];
  summaries: string[];
  editors: GutendexPerson[];
  translators: GutendexPerson[];
  subjects: string[];
  bookshelves: string[];
  languages: string[];
  copyright: boolean;
  media_type: string;
  formats: Record<string, string | undefined>;
  download_count: number;
}

export interface GutendexBooksResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: GutendexBook[];
}





export const fetchPotterBooks = createAsyncThunk<Book[]>(
  'books/fetchPotterBooks',
  async () => {
    const response = await fetch('https://www.googleapis.com/books/v1/volumes');
    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }
    
    const json = await response.json();

    return (
      json.results ?? []).map((element: GutendexBook): Book => ({
      id: element.id,
        title: element.title || 'Без названия',
        author:
          element.authors.map((a) => a.name).join(', ') ||
          element.editors.map((e) => e.name).join(', ') || 'Автор не указан',
        summary: element.summaries[0] ?? 'Описание отсутствует.',
        cover:
          element.formats['image/jpeg'] ??
          'https://via.placeholder.com/300x450?text=No+Cover',
        downloadCount: element.download_count,
    })
   
  );
  }
);

export interface OpenLibraryPageResult {
  docs: any[];
  numFound: number;
}

export const fetchOpenLibraryPage = createAsyncThunk<
  OpenLibraryPageResult,
  { query: string; page: number; limit?: number }
>('books/fetchOpenLibraryPage', async ({ query, page, limit = 20 }) => {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(
    query
  )}&page=${page}&limit=${limit}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }

  const data = await response.json();
  return {
    docs: data.docs ?? [],
    numFound: data.numFound ?? 0,
  };
}
);



// const booksSlice = createSlice({
//   name: 'books',
//   initialState,
//   reducers: {
//     setSearch: (state, action: PayloadAction<string>) => {
//       state.search = action.payload
//     },
//     setGenre: (state, action: PayloadAction<string>) => {
//       state.genre = action.payload
//     },
//     setOnlyAvailable: (state, action: PayloadAction<boolean>) => {
//       state.onlyAvailable = action.payload
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchPotterBooks.pending, (state) => {
//         state.status = 'loading'
//         state.error = null
//       })
//       .addCase(fetchPotterBooks.fulfilled, (state, action) => {
//         state.status = 'succeeded'
        
//         state.items = action.payload

//         console.log(state.items, 'state.items', action.payload )
//       })
//       .addCase(fetchPotterBooks.rejected, (state, action) => {
//         state.status = 'failed'
//         state.error = action.error.message ?? 'Ошибка загрузки книг'
//       })
//   },
// })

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
      .addCase(fetchOpenLibraryPage.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchOpenLibraryPage.fulfilled, (state, action) => {
        state.status = 'succeeded'
        
        state.items = action.payload

        console.log(state.items, 'state.items', action.payload )
      })
      .addCase(fetchOpenLibraryPage.rejected, (state, action) => {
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