import { useCart } from '../CartContext';
import { Book } from '../types';

interface CartPageProps {
  onContinueShopping: () => void;
}

export default function CartPage({ onContinueShopping }: CartPageProps) {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  return (
    <div className="container my-4">
      {/* Page Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h2 className="mb-0">
          <span className="me-2">🛒</span> Your Shopping Cart
        </h2>
        <button className="btn btn-outline-primary" onClick={onContinueShopping}>
          ← Continue Shopping
        </button>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-5">
          <p className="fs-5 text-muted">Your cart is empty.</p>
          <button className="btn btn-primary mt-2" onClick={onContinueShopping}>
            Browse Books
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {/* Cart Items */}
          <div className="col-lg-8">
            <div className="card shadow-sm">
              <div className="card-body p-0">
                <table className="table table-hover mb-0 align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>Book</th>
                      <th className="text-center">Price</th>
                      <th className="text-center">Qty</th>
                      <th className="text-center">Subtotal</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map(({ book, quantity }) => (
                      <tr key={book.bookId}>
                        <td>
                          <div className="fw-semibold">{book.title}</div>
                          <small className="text-muted">{book.author}</small>
                        </td>
                        <td className="text-center">${book.price.toFixed(2)}</td>
                        <td className="text-center" style={{ width: '130px' }}>
                          <div className="input-group input-group-sm justify-content-center">
                            <button
                              className="btn btn-outline-secondary"
                              onClick={() => updateQuantity(book.bookId, quantity - 1)}
                            >−</button>
                            <input
                              type="number"
                              className="form-control text-center"
                              style={{ maxWidth: '50px' }}
                              value={quantity}
                              min={1}
                              onChange={e => updateQuantity(book.bookId, parseInt(e.target.value) || 1)}
                            />
                            <button
                              className="btn btn-outline-secondary"
                              onClick={() => updateQuantity(book.bookId, quantity + 1)}
                            >+</button>
                          </div>
                        </td>
                        <td className="text-center fw-semibold">
                          ${(book.price * quantity).toFixed(2)}
                        </td>
                        <td className="text-center">
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => removeFromCart(book.bookId)}
                            title="Remove"
                          >✕</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-3 d-flex justify-content-end">
              <button className="btn btn-outline-danger btn-sm" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="card shadow-sm">
              <div className="card-header table-dark text-white">
                <h5 className="mb-0">Order Summary</h5>
              </div>
              <div className="card-body">
                {items.map(({ book, quantity }) => (
                  <div key={book.bookId} className="d-flex justify-content-between mb-2">
                    <span className="text-truncate me-2" style={{ maxWidth: '200px' }}>
                      {book.title} <span className="text-muted">× {quantity}</span>
                    </span>
                    <span>${(book.price * quantity).toFixed(2)}</span>
                  </div>
                ))}
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                {/* Bootstrap tooltip via data attributes - Bootstrap #1: tooltip on checkout */}
                <button
                  className="btn btn-success w-100 mt-3"
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  title="Checkout is not implemented in this demo"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
