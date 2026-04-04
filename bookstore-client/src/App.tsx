import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { CartProvider } from './CartContext';
import BookList from './components/BookList';
import CartPage from './components/CartPage';
import AdminBooks from './components/AdminBooks';

// Separate component so hooks work inside BrowserRouter
function AppInner() {
  const [returnPage, setReturnPage] = useState(1);
  const [returnCategory, setReturnCategory] = useState('');
  const [cartView, setCartView] = useState(false);
  const navigate = useNavigate();

  const goToCart = (page: number, category: string) => {
    setReturnPage(page);
    setReturnCategory(category);
    setCartView(true);
  };

  const goBackToBooks = () => {
    setCartView(false);
  };

  return (
    <>
      <nav className="navbar navbar-dark bg-dark px-3">
        <Link to="/" className="navbar-brand fw-bold text-decoration-none">
          📖 Hilton's Bookstore
        </Link>
        <div className="d-flex gap-2">
          {cartView && (
            <button className="btn btn-outline-light btn-sm" onClick={goBackToBooks}>
              ← Back to Books
            </button>
          )}
          <Link to="/adminbooks" className="btn btn-outline-warning btn-sm">
            ⚙️ Admin
          </Link>
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            cartView ? (
              <CartPage onContinueShopping={goBackToBooks} />
            ) : (
              <BookList
                initialPage={returnPage}
                initialCategory={returnCategory}
                onNavigateToCart={goToCart}
              />
            )
          }
        />
        <Route path="/adminbooks" element={<AdminBooks />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppInner />
      </CartProvider>
    </BrowserRouter>
  );
}
