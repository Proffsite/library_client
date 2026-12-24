import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface CatalogBook {
  key: string
  title: string
  author_name?: string[]
  first_publish_year?: number
  cover_i?: number
  subject?: string[]
  edition_count?: number
}

export interface CatalogCategory {
  id: string
  label: string
  subject: string
}

export const catalogCategories: CatalogCategory[] = [
  { id: 'all', label: 'Все книги', subject: '' },
  { id: 'fiction', label: 'Художественная литература', subject: 'fiction' },
  { id: 'science', label: 'Наука и технологии', subject: 'science' },
  { id: 'history', label: 'История', subject: 'history' },
  { id: 'programming', label: 'Программирование', subject: 'programming' },
  { id: 'children', label: 'Детская литература', subject: 'juvenile literature' },
  { id: 'art', label: 'Искусство', subject: 'art' },
]

interface CatalogState {
  books: CatalogBook[]
  total: number
  page: number
  search: string
  category: string
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: CatalogState = {
  books: [],
  total: 0,
  page: 1,
  search: '',
  category: 'all',
  status: 'idle',
  error: null,
}

interface FetchCatalogArgs {
  search: string
  category: string
  page: number
}

export const fetchCatalogBooks = createAsyncThunk(
  'catalog/fetchBooks',
  async ({ search, category, page }: FetchCatalogArgs, { signal }) => {
    const selectedCategory = catalogCategories.find((item) => item.id === category)
    const terms = [search.trim(), selectedCategory?.subject ? `subject:"${selectedCategory.subject}"` : '']
      .filter(Boolean)
      .join(' ')
    const params = new URLSearchParams({
      q: terms || 'subject:books',
      page: String(page),
      limit: '20',
      fields: 'key,title,author_name,first_publish_year,cover_i,subject,edition_count',
    })
    const response = await fetch(`https://openlibrary.org/search.json?${params}`, { signal })
    if (!response.ok) throw new Error(`Open Library вернул ошибку ${response.status}`)
    const data = await response.json()
    return {
      books: (data.docs ?? []) as CatalogBook[],
      total: Number(data.numFound ?? data.num_found ?? 0),
      page,
    }
  },
)

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    setCatalogSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
      state.page = 1
    },
    setCatalogCategory(state, action: PayloadAction<string>) {
      state.category = action.payload
      state.page = 1
    },
    setCatalogPage(state, action: PayloadAction<number>) {
      state.page = action.payload
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchCatalogBooks.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchCatalogBooks.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.books = action.payload.books
        state.total = action.payload.total
        state.page = action.payload.page
      })
      .addCase(fetchCatalogBooks.rejected, (state, action) => {
        if (action.meta.aborted) return
        state.status = 'failed'
        state.error = action.error.message ?? 'Не удалось загрузить каталог'
      })
  },
})

export const { setCatalogSearch, setCatalogCategory, setCatalogPage } = catalogSlice.actions
export default catalogSlice.reducer
