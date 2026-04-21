import { useEffect, useState } from "react";
import axiosInstance, { getApiErrorMessage } from "../api/axiosInstance";

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axiosInstance.get("/orders");
        setOrders(response.data);
      } catch (error) {
        setErrorMessage(getApiErrorMessage(error, "Could not load orders"));
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <section className="content-section">
      <h2>Your Orders</h2>
      {loading && <p>Loading orders...</p>}
      {errorMessage && <p className="error-text">{errorMessage}</p>}

      {!loading && orders.length === 0 && <p>No orders found yet.</p>}

      <div className="orders-grid">
        {orders.map((order) => (
          <div className="order-card" key={order.orderId}>
            <div className="order-card-header">
              <h3>Order #{order.orderId}</h3>
              <span className="status-badge">{order.status}</span>
            </div>
            <p className="muted-text">
              Date: {new Date(order.orderDate).toLocaleString()}
            </p>
            <p className="muted-text">
              Total: Rs. {Number(order.totalAmount).toFixed(2)}
            </p>
            <div className="order-items">
              {order.items.map((item) => (
                <div key={`${order.orderId}-${item.bookId}`} className="order-item-row">
                  <span>
                    {item.title} x {item.quantity}
                  </span>
                  <strong>Rs. {Number(item.subtotal).toFixed(2)}</strong>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OrdersPage;
