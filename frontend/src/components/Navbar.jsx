import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        Bookstore
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/books">Books</NavLink>
        {isAuthenticated && <NavLink to="/cart">Cart</NavLink>}
        {isAuthenticated && <NavLink to="/orders">Orders</NavLink>}
        {isAdmin && <NavLink to="/admin/books/new">Add Book</NavLink>}
      </nav>

      <div className="nav-actions">
        {isAuthenticated ? (
          <>
            <span className="welcome-text">
              {user?.name} ({isAdmin ? "Admin" : "User"})
            </span>
            <button className="secondary-button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/auth" className="primary-link-button">
            Login / Register
          </Link>
        )}
      </div>
    </header>
  );
}

export default Navbar;
