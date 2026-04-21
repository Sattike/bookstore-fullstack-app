import { useEffect, useState } from "react";
import axiosInstance, { getApiErrorMessage } from "../api/axiosInstance";
import BookCard from "../components/BookCard";
import { useAuth } from "../context/AuthContext";

function BookListPage() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const { isAdmin } = useAuth();

  const fetchBooks = async (keyword = "") => {
    setLoading(true);
    setErrorMessage("");
    try {
      const response = await axiosInstance.get("/books", {
        params: keyword ? { keyword } : {}
      });
      setBooks(response.data);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, "Could not load books"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    fetchBooks(search);
  };

  return (
    <section className="content-section">
      <div className="section-header">
        <div>
          <h2>Books</h2>
          <p className="muted-text">
            Search by title, author, or category. {isAdmin && "Admin users can edit and delete books here."}
          </p>
        </div>
      </div>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search books..."
        />
        <button className="primary-button" type="submit">
          Search
        </button>
      </form>

      {loading && <p>Loading books...</p>}
      {errorMessage && <p className="error-text">{errorMessage}</p>}

      <div className="book-grid">
        {!loading && books.length === 0 && <p>No books found.</p>}
        {books.map((book) => (
          <BookCard key={book.id} book={book} onRefresh={() => fetchBooks(search)} />
        ))}
      </div>
    </section>
  );
}

export default BookListPage;
