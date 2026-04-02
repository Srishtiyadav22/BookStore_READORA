import { useState, useEffect } from "react";
import { MdShoppingCart } from "react-icons/md";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [currency, setCurrency] = useState("INR");
  const [showDropdown, setShowDropdown] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
  const updateCart = () => {
    const count = localStorage.getItem("cartCount") || 0;
    setCartCount(count);

    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  };

  updateCart();

  window.addEventListener("storage", updateCart);

  return () =>
    window.removeEventListener("storage", updateCart);
}, []);

  /* ---------- LOGOUT ---------- */
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userId");
    localStorage.removeItem("cart");

    setUser(null);
    setCartCount(0);

    alert("Logged Out ✅");

    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      {/* LOGO */}
      <h2 className="logo" onClick={() => navigate("/")}>
        Readora
      </h2>

      {/* DROPDOWN */}
      <div
        className="dropdown"
        onMouseEnter={() => setShowDropdown(true)}
        onMouseLeave={() => setShowDropdown(false)}
      >
        <button className="drop-btn">Bookstore ▾</button>

        {showDropdown && (
          <div className="dropdown-menu">
            <p>Premium</p>
            <p>Bestsellers</p>
            <p>New Arrivals</p>
            <p>Academic</p>
            <p>Professional</p>
          </div>
        )}
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search Products by Name, Author, ISBN..."
        className="search"
      />

      {/* RIGHT SIDE */}
      <div className="nav-actions">
        {/* CURRENCY */}
        <div className="nav-util">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg"
            alt="flag"
            className="flag-icon"
          />

          <select
            className="currency-dropdown"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option value="INR">INR</option>
            <option value="USD">USD</option>
          </select>
        </div>

        <div className="vertical-divider"></div>

        {/* LOGIN / LOGOUT */}
        <div className="auth-links">
          {!user ? (
            <>
              <Link to="/login" className="login-btn">
                Login
              </Link>

              <Link to="/signup" className="login-btn">
                Signup
              </Link>
            </>
          ) : (
            <>
              <span className="user-name">
                Hi, {user.name || "User"}
              </span>

              <button
                className="login-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* CART */}
        <div
          className="cart-container"
onClick={() => navigate("/cart")}        >
          <MdShoppingCart className="cart-icon" />

          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;