import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance, { getApiErrorMessage } from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";

function BookDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();
  const [book, setBook] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await axiosInstance.get(`/books/${id}`);
        setBook(response.data);
      } catch (error) {
        setErrorMessage(getApiErrorMessage(error, "Could not load book"));
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }

    try {
      await axiosInstance.post("/cart/items", {
        bookId: Number(id),
        quantity: Number(quantity)
      });
      alert("Book added to cart");
      navigate("/cart");
    } catch (error) {
      alert(getApiErrorMessage(error, "Could not add to cart"));
    }
  };

  if (loading) {
    return <p>Loading book details...</p>;
  }

  if (errorMessage) {
    return <p className="error-text">{errorMessage}</p>;
  }

  if (!book) {
    return null;
  }

  return (
    <section className="details-card">
      <img
        src={book.imageUrl || "https://via.placeholder.com/450x320?text=Book"}
        alt={book.title}
        className="details-image"
      />

      <div className="details-content">
        <span className="category-badge">{book.category}</span>
        <h2>{book.title}</h2>
        <p className="muted-text">Author: {book.author}</p>
        <p>{book.description}</p>
        <h3>Rs. {Number(book.price).toFixed(2)}</h3>
        <p>Available stock: {book.stock}</p>

        {!isAdmin && (
          <div className="quantity-box">
            <label>
              Quantity
              <input
                type="number"
                min="1"
                max={book.stock}
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
              />
            </label>
            <button className="primary-button" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default BookDetailsPage;
