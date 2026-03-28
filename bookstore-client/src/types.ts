export interface Book {
  bookId: number;
  title: string;
  author: string;
  publisher: string;
  isbn: string;
  classification: string;
  category: string;
  pageCount: number;
  price: number;
}

export interface BooksResponse {
  totalCount: number;
  page: number;
  pageSize: number;
  books: Book[];
}

export interface CartItem {
  book: Book;
  quantity: number;
}
