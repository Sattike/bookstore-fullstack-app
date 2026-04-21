import { useEffect, useState } from "react";
import axiosInstance, { getApiErrorMessage } from "../api/axiosInstance";

function CartPage() {
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchCart = async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const response = await axiosInstance.get("/cart");
      setCart(response.data);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, "Could not load cart"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemove = async (bookId) => {
    try {
      const response = await axiosInstance.delete(`/cart/items/${bookId}`);
      setCart(response.data);
    } catch (error) {
      alert(getApiErrorMessage(error, "Could not remove item"));
    }
  };

  const handlePlaceOrder = async () => {
    setPlacingOrder(true);
    try {
      await axiosInstance.post("/orders");
      alert("Order placed successfully");
      await fetchCart();
    } catch (error) {
      alert(getApiErrorMessage(error, "Could not place order"));
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <section className="content-section">
      <h2>Your Cart</h2>
      {loading && <p>Loading cart...</p>}
      {errorMessage && <p className="error-text">{errorMessage}</p>}

      {!loading && cart.items.length === 0 && <p>Your cart is empty.</p>}

      <div className="list-card">
        {cart.items.map((item) => (
          <div className="list-row" key={item.bookId}>
            <div>
              <h4>{item.title}</h4>
              <p className="muted-text">
                Quantity: {item.quantity} | Price: Rs. {Number(item.price).toFixed(2)}
              </p>
            </div>
            <div className="row-actions">
              <strong>Rs. {Number(item.subtotal).toFixed(2)}</strong>
              <button className="danger-button" onClick={() => handleRemove(item.bookId)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {!loading && cart.items.length > 0 && (
        <div className="summary-card">
          <h3>Total: Rs. {Number(cart.totalAmount).toFixed(2)}</h3>
          <button className="primary-button" onClick={handlePlaceOrder} disabled={placingOrder}>
            {placingOrder ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      )}
    </section>
  );
}

export default CartPage;
