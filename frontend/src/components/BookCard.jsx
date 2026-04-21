import { Link, useNavigate } from "react-router-dom";
import axiosInstance, { getApiErrorMessage } from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";

function BookCard({ book, onRefresh }) {
  const { isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }

    try {
      await axiosInstance.post("/cart/items", {
        bookId: book.id,
        quantity: 1
      });
      alert("Book added to cart");
    } catch (error) {
      alert(getApiErrorMessage(error, "Could not add to cart"));
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this book?")) {
      return;
    }

    try {
      await axiosInstance.delete(`/books/${book.id}`);
      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      alert(getApiErrorMessage(error, "Could not delete book"));
    }
  };

  return (
    <article className="book-card">
      <img
        src={book.imageUrl || "https://via.placeholder.com/300x220?text=Book"}
        alt={book.title}
        className="book-card-image"
      />
      <div className="book-card-content">
        <span className="category-badge">{book.category}</span>
        <h3>{book.title}</h3>
        <p className="muted-text">by {book.author}</p>
        <p className="description-preview">{book.description}</p>
        <div className="card-footer">
          <strong>Rs. {Number(book.price).toFixed(2)}</strong>
          <span>Stock: {book.stock}</span>
        </div>

        <div className="card-actions">
          <Link className="secondary-link-button" to={`/books/${book.id}`}>
            View Details
          </Link>
          {!isAdmin && (
            <button className="primary-button" onClick={handleAddToCart}>
              Add to Cart
            </button>
          )}
        </div>

        {isAdmin && (
          <div className="admin-actions">
            <button
              className="secondary-button"
              onClick={() => navigate(`/admin/books/${book.id}/edit`)}
            >
              Edit
            </button>
            <button className="danger-button" onClick={handleDelete}>
              Delete
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export default BookCard;
