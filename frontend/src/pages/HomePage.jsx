import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="hero-section">
      <div className="hero-card">
        <p className="eyebrow">Full-Stack Bookstore Web Application</p>
        <h1>Buy books, manage inventory, and place orders in one simple app.</h1>
        <p className="hero-text">
          This bookstore project includes Spring Boot, MySQL, JWT authentication,
          role-based access control, cart management, and a React frontend.
        </p>
        <div className="hero-actions">
          <Link to="/books" className="primary-link-button">
            Browse Books
          </Link>
          <Link to="/auth" className="secondary-link-button">
            Login / Register
          </Link>
        </div>

        <div className="demo-box">
          <h3>Demo Accounts</h3>
          <p>Admin: admin@bookstore.com / admin123</p>
          <p>User: user@bookstore.com / user123</p>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
