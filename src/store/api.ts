export interface Book {
  id: string
  title: string
  author: string
  year: number
  cover: string
  genre: string
  available: boolean
}

const LOCAL_BOOKS: Book[] = [
  {
    id: 'local-1',
    title: 'Война и мир',
    author: 'Лев Толстой',
    year: 1869,
    cover: 'src/img/books/Война и мир.png',
    genre: 'Классика',
    available: false,
  },
  {
    id: 'local-2',
    title: 'Преступление и наказание',
    author: 'Фёдор Достоевский',
    year: 1866,
    cover: 'src/img/books/Преступление и наказание.png',
    genre: 'Классика',
    available: false,
  },
  {
    id: 'local-3',
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    year: 1967,
    cover: 'src/img/books/Мастер и Маргарита.png',
    genre: 'Роман',
    available: true,
  },
  {
    id: 'local-4',
    title: 'Три товарища',
    author: 'Эрих Мария Ремарк',
    year: 1936,
    cover: 'src/img/books/Три товарища.png',
    genre: 'Роман',
    available: true,
  },
  {
    id: 'local-5',
    title: '1984',
    author: 'Джордж Оруэлл',
    year: 1949,
    cover: 'src/img/books/1984.png',
    genre: 'Антиутопия',
    available: true,
  },
  {
    id: 'local-6',
    title: 'Маленький принц',
    author: 'Антуан де Сент-Экзюпери',
    year: 1943,
    cover: 'src/img/books/Маленький принц.png',
    genre: 'Повесть',
    available: true,
  },
]

export const NEW_ARRIVALS: Book[] = [
  {
    id: 'new-1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    year: 1925,
    cover: 'src/img/books/The Great Gatsby.png',
    genre: 'Классика',
    available: true,
  },
  {
    id: 'new-2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    year: 1960,
    cover: 'src/img/books/To Kill a Mockingbird.png',
    genre: 'Роман',
    available: true,
  },
  {
    id: 'new-3',
    title: 'The Catcher in the Rye',
    author: 'J. D. Salinger',
    year: 1951,
    cover: 'src/img/books/The Catcher in the Rye.png',
    genre: 'Роман',
    available: false,
  },
  {
    id: 'new-4',
    title: 'Brave New World',
    author: 'Aldous Huxley',
    year: 1932,
    cover: 'src/img/books/Brave New World.png',
    genre: 'Антиутопия',
    available: true,
  },
]

const fetchHarryPotterBooks = async (): Promise<Book[]> => {
  try {
    const res = await fetch('https://api.potterdb.com/v1/books')
    if (!res.ok) throw new Error('PotterDB недоступен')
    const json = await res.json()

    return (json.data ?? []).map((item: any, index: number) => {
      const attr = item.attributes ?? {}
      return {
        id: `hp-${item.id ?? index}`,
        title: attr.title ?? 'Harry Potter',
        author: attr.author ?? 'J. K. Rowling',
        year: attr.release_date ? new Date(attr.release_date).getFullYear() : 1997 + index,
        cover: attr.cover ?? 'https://via.placeholder.com/300x400?text=Harry+Potter',
        genre: 'Фэнтези',
        available: index % 2 === 0,
      }
    })
  } catch {
    return []
  }
}

export const fetchBooks = async (): Promise<Book[]> => {
  const hpBooks = await fetchHarryPotterBooks()
  return [...hpBooks, ...LOCAL_BOOKS]
}