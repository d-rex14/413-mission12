import { useEffect, useState } from 'react';
import { Book } from '../types';

const emptyBook: Omit<Book, 'bookId'> = {
  title: '',
  author: '',
  publisher: '',
  isbn: '',
  classification: '',
  category: '',
  pageCount: 0,
  price: 0,
};

export default function AdminBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Omit<Book, 'bookId'>>(emptyBook);
  const [feedback, setFeedback] = useState<{ msg: string; type: 'success' | 'danger' } | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  const fetchBooks = () => {
    setLoading(true);
    fetch('/api/books?pageSize=100&sortAsc=true')
      .then(r => r.json())
      .then(data => { setBooks(data.books); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchBooks(); }, []);

  const showFeedback = (msg: string, type: 'success' | 'danger') => {
    setFeedback({ msg, type });
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'pageCount' ? parseInt(value) || 0
             : name === 'price'     ? parseFloat(value) || 0
             : value,
    }));
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingBook(null);
    setFormData(emptyBook);
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setIsAdding(false);
    setFormData({
      title: book.title, author: book.author, publisher: book.publisher,
      isbn: book.isbn, classification: book.classification, category: book.category,
      pageCount: book.pageCount, price: book.price,
    });
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingBook(null);
  };

  const handleSave = async () => {
    if (isAdding) {
      const res = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        showFeedback('Book added successfully!', 'success');
        fetchBooks();
        setIsAdding(false);
      } else {
        showFeedback('Failed to add book.', 'danger');
      }
    } else if (editingBook) {
      const res = await fetch(`/api/books/${editingBook.bookId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, bookId: editingBook.bookId }),
      });
      if (res.ok) {
        showFeedback('Book updated successfully!', 'success');
        fetchBooks();
        setEditingBook(null);
      } else {
        showFeedback('Failed to update book.', 'danger');
      }
    }
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/books/${id}`, { method: 'DELETE' });
    if (res.ok) {
      showFeedback('Book deleted.', 'success');
      fetchBooks();
    } else {
      showFeedback('Failed to delete book.', 'danger');
    }
    setDeleteConfirmId(null);
  };

  const isFormOpen = isAdding || editingBook !== null;

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>⚙️ Admin — Manage Books</h2>
        {!isFormOpen && (
          <button className="btn btn-success" onClick={handleAdd}>
            + Add Book
          </button>
        )}
      </div>

      {/* Feedback alert */}
      {feedback && (
        <div className={`alert alert-${feedback.type} alert-dismissible`} role="alert">
          {feedback.msg}
        </div>
      )}

      {/* Add / Edit Form */}
      {isFormOpen && (
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-dark text-white">
            {isAdding ? 'Add New Book' : `Editing: ${editingBook?.title}`}
          </div>
          <div className="card-body">
            <div className="row g-3">
              {[
                { label: 'Title', name: 'title', type: 'text' },
                { label: 'Author', name: 'author', type: 'text' },
                { label: 'Publisher', name: 'publisher', type: 'text' },
                { label: 'ISBN', name: 'isbn', type: 'text' },
                { label: 'Classification', name: 'classification', type: 'text' },
                { label: 'Category', name: 'category', type: 'text' },
                { label: 'Page Count', name: 'pageCount', type: 'number' },
                { label: 'Price ($)', name: 'price', type: 'number' },
              ].map(field => (
                <div className="col-md-6 col-lg-3" key={field.name}>
                  <label className="form-label fw-semibold">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    className="form-control"
                    value={(formData as any)[field.name]}
                    onChange={handleChange}
                    step={field.name === 'price' ? '0.01' : undefined}
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 d-flex gap-2">
              <button className="btn btn-primary" onClick={handleSave}>
                {isAdding ? 'Add Book' : 'Save Changes'}
              </button>
              <button className="btn btn-outline-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Books Table */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status" />
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Pages</th>
                <th>Price</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="table-group-divider">
              {books.map(book => (
                <tr key={book.bookId} className={editingBook?.bookId === book.bookId ? 'table-warning' : ''}>
                  <td>
                    <div className="fw-semibold">{book.title}</div>
                    <small className="text-muted">{book.isbn}</small>
                  </td>
                  <td>{book.author}</td>
                  <td><span className="badge bg-secondary">{book.category}</span></td>
                  <td>{book.pageCount.toLocaleString()}</td>
                  <td>${book.price.toFixed(2)}</td>
                  <td className="text-center">
                    {deleteConfirmId === book.bookId ? (
                      <div className="d-flex gap-1 justify-content-center">
                        <span className="me-1 small text-danger fw-semibold">Sure?</span>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(book.bookId)}>Yes</button>
                        <button className="btn btn-outline-secondary btn-sm" onClick={() => setDeleteConfirmId(null)}>No</button>
                      </div>
                    ) : (
                      <div className="d-flex gap-1 justify-content-center">
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => handleEdit(book)}
                          disabled={isAdding}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => setDeleteConfirmId(book.bookId)}
                          disabled={isAdding}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
