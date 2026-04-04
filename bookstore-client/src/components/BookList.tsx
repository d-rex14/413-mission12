import { useEffect, useState } from 'react';
import { Book, BooksResponse } from '../types';
import { useCart } from '../CartContext';

interface BookListProps {
  initialPage?: number;
  initialCategory?: string;
  onNavigateToCart: (returnPage: number, returnCategory: string) => void;
}

export default function BookList({ initialPage = 1, initialCategory = '', onNavigateToCart }: BookListProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(5);
  const [sortAsc, setSortAsc] = useState(true);
  const [category, setCategory] = useState(initialCategory);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [addedBookId, setAddedBookId] = useState<number | null>(null);

  const { addToCart, items, totalItems, totalPrice } = useCart();

  const totalPages = Math.ceil(totalCount / pageSize);

  useEffect(() => {
    fetch('/api/books/categories')
      .then(r => r.json())
      .then(setCategories);
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
      sortAsc: String(sortAsc),
    });
    if (category) params.set('category', category);

    fetch(`/api/books?${params}`)
      .then(r => r.json())
      .then((data: BooksResponse) => {
        setBooks(data.books);
        setTotalCount(data.totalCount);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page, pageSize, sortAsc, category]);

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    setPage(1);
  };

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(e.target.value));
    setPage(1);
  };

  const handleAddToCart = (book: Book) => {
    addToCart(book);
    setAddedBookId(book.bookId);
    setTimeout(() => setAddedBookId(null), 1500);
  };

  const cartCount = (bookId: number) => items.find(i => i.book.bookId === bookId)?.quantity ?? 0;

  return (
    <div className="container-fluid my-4">
      <div className="row g-4">

        {/* ── Sidebar: filters + cart summary ── */}
        <div className="col-lg-3 col-md-4">

          {/* Cart Summary Card */}
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
              <span>🛒 Cart</span>
              {totalItems > 0 && (
                <span className="badge bg-warning text-dark">{totalItems}</span>
              )}
            </div>
            <div className="card-body">
              {totalItems === 0 ? (
                <p className="text-muted small mb-0">Your cart is empty.</p>
              ) : (
                <>
                  {items.map(({ book, quantity }) => (
                    <div key={book.bookId} className="d-flex justify-content-between small mb-1">
                      <span className="text-truncate me-1" style={{ maxWidth: '150px' }}>{book.title}</span>
                      <span className="text-muted">×{quantity} ${(book.price * quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <hr className="my-2" />
                  <div className="d-flex justify-content-between fw-bold">
                    <span>Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <button
                    className="btn btn-dark btn-sm w-100 mt-2"
                    onClick={() => onNavigateToCart(page, category)}
                  >
                    View Cart
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Category Filter — Bootstrap list-group flush */}
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white">
              Filter by Category
            </div>
            {/* Bootstrap Feature #1: list-group-flush removes outer borders for seamless card integration */}
            <ul className="list-group list-group-flush">
              <li
                className={`list-group-item list-group-item-action ${category === '' ? 'active' : ''}`}
                style={{ cursor: 'pointer' }}
                onClick={() => handleCategoryChange('')}
              >
                All Categories
              </li>
              {categories.map(cat => (
                <li
                  key={cat}
                  className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${category === cat ? 'active' : ''}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Main content ── */}
        <div className="col-lg-9 col-md-8">
          <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
            <h2 className="mb-0">
              📚 {category || 'All Books'}
              {!loading && (
                <span className="fs-6 text-muted ms-2">({totalCount} books)</span>
              )}
            </h2>

            <div className="d-flex align-items-center gap-2 flex-wrap">
              <label className="form-label mb-0 fw-semibold">Per page:</label>
              <select
                className="form-select form-select-sm"
                style={{ width: 'auto' }}
                value={pageSize}
                onChange={handlePageSizeChange}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
              </select>

              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => { setSortAsc(p => !p); setPage(1); }}
              >
                Title {sortAsc ? '▲ A–Z' : '▼ Z–A'}
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-striped table-hover table-bordered align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>Title</th>
                      <th>Author</th>
                      <th>Category</th>
                      <th>Pages</th>
                      <th>Price</th>
                      <th></th>
                    </tr>
                  </thead>
                  {/* Bootstrap Feature #2: table-group-divider adds a thick border between thead and tbody */}
                  <tbody className="table-group-divider">
                    {books.map(book => (
                      <tr key={book.bookId}>
                        <td>
                          <div className="fw-semibold">{book.title}</div>
                          <small className="text-muted">{book.publisher} · {book.isbn}</small>
                        </td>
                        <td>{book.author}</td>
                        <td>
                          <span
                            className="badge bg-secondary"
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleCategoryChange(book.category)}
                            title={`Filter by ${book.category}`}
                          >
                            {book.category}
                          </span>
                        </td>
                        <td>{book.pageCount.toLocaleString()}</td>
                        <td>${book.price.toFixed(2)}</td>
                        <td>
                          <button
                            className={`btn btn-sm ${addedBookId === book.bookId ? 'btn-success' : 'btn-outline-primary'}`}
                            onClick={() => handleAddToCart(book)}
                          >
                            {addedBookId === book.bookId
                              ? '✓ Added!'
                              : cartCount(book.bookId) > 0
                                ? `In Cart (${cartCount(book.bookId)})`
                                : 'Add to Cart'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <nav aria-label="Book pagination">
                <ul className="pagination justify-content-center flex-wrap mb-0">
                  <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setPage(1)}>«</button>
                  </li>
                  <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setPage(p => p - 1)}>‹</button>
                  </li>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                    <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
                      <button className="page-link" onClick={() => setPage(p)}>{p}</button>
                    </li>
                  ))}
                  <li className={`page-item ${page === totalPages || totalPages === 0 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setPage(p => p + 1)}>›</button>
                  </li>
                  <li className={`page-item ${page === totalPages || totalPages === 0 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setPage(totalPages)}>»</button>
                  </li>
                </ul>
              </nav>
              <p className="text-center text-muted small mt-1">
                Page {page} of {Math.max(totalPages, 1)}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
