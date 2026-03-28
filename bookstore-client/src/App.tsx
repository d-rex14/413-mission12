import { useState } from 'react';
import { CartProvider } from './CartContext';
import BookList from './components/BookList';
import CartPage from './components/CartPage';

type View = 'books' | 'cart';

export default function App() {
  const [view, setView] = useState<View>('books');
  const [returnPage, setReturnPage] = useState(1);
  const [returnCategory, setReturnCategory] = useState('');

  const goToCart = (page: number, category: string) => {
    setReturnPage(page);
    setReturnCategory(category);
    setView('cart');
  };

  const goBackToBooks = () => {
    setView('books');
  };

  return (
    <CartProvider>
      <nav className="navbar navbar-dark bg-dark px-3">
        <span className="navbar-brand fw-bold">📖 Hilton's Bookstore</span>
        <button
          className="btn btn-outline-light btn-sm"
          onClick={() => view === 'cart' ? goBackToBooks() : undefined}
          style={{ visibility: view === 'cart' ? 'visible' : 'hidden' }}
        >
          ← Back to Books
        </button>
      </nav>

      {view === 'books' ? (
        <BookList
          initialPage={returnPage}
          initialCategory={returnCategory}
          onNavigateToCart={goToCart}
        />
      ) : (
        <CartPage onContinueShopping={goBackToBooks} />
      )}
    </CartProvider>
  );
}
