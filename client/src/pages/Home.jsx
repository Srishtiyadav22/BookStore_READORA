import { useState, useEffect } from "react";
import axios from "axios";
import "./Home.css";
import Sidebar from "../components/Sidebar";

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadingId, setLoadingId] = useState(null); // prevent multiple clicks

  /* ---------------- SLIDES ---------------- */
  const slides = [
    { id: 1, title: "IBC Judgments that Shaped 2025", subtitle: "Live Webinar | 26th February 2026", gradient: "linear-gradient(to right, #002b2d, #4ebba4)", buttonText: "Register Now for FREE" },
    { id: 2, title: "Discover Your Next Favorite Book 📚", subtitle: "Romance, Thriller, Law & More", gradient: "linear-gradient(to right, #d291bc, #f8cdda)", buttonText: "Shop Now" },
    { id: 3, title: "Union Budget 2026 Highlights", subtitle: "Expert Analysis & Key Takeaways", gradient: "linear-gradient(to right, #2c3e50, #4ca1af)", buttonText: "Download Guide" },
  ];

  /* ---------------- AUTO SLIDER ---------------- */
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  /* ---------------- BOOK DATA ---------------- */
  const preOrderBooks = [
    { id: 1, title: "Corporate Law Guide", author: "R. Sharma", price: 799, image: "https://picsum.photos/150?1" },
    { id: 2, title: "GST Complete Manual", author: "A. Mehta", price: 999, image: "https://picsum.photos/150?2" },
    { id: 3, title: "Income Tax Handbook", author: "V. Rao", price: 650, image: "https://picsum.photos/150?3" },
    { id: 4, title: "Banking & Finance", author: "K. Verma", price: 899, image: "https://picsum.photos/150?4" },
  ];

  const latestReleases = [
    { id: 5, title: "Direct Tax Vivad", author: "Taxmann", price: 540, image: "https://picsum.photos/150?5" },
    { id: 6, title: "Public Gambling Act", author: "Bare Act", price: 120, image: "https://picsum.photos/150?6" },
    { id: 7, title: "National Sports Code", author: "Legal Press", price: 300, image: "https://picsum.photos/150?7" },
    { id: 8, title: "Contract Law 2024", author: "S. Gupta", price: 450, image: "https://picsum.photos/150?8" },
  ];

  /* ---------------- ADD TO CART ---------------- */
  const addToCart = async (book) => {
    if (loadingId === book.id) return; // prevent multiple clicks
    setLoadingId(book.id);

    try {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        alert("Login first");
        setLoadingId(null);
        return;
      }

      // Send payload to backend
      const payload = {
        userId,
        book: {
          bookId: book.id.toString(),  // must match backend
          title: book.title,
          price: book.price,
          image: book.image,
        },
      };

      const res = await axios.post("http://localhost:5000/api/cart/add", payload);

      if (res.data.success) {
        let count = Number(localStorage.getItem("cartCount") || 0);
        count++;
        localStorage.setItem("cartCount", count);
        window.dispatchEvent(new Event("storage"));
        alert("Added to Cart ✅");
      }

    } catch (err) {
      console.log(err);
      alert("Error adding to cart ❌");
    } finally {
      setLoadingId(null);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="home-layout">
      <Sidebar />
      <div className="home-page-container">

        {/* HERO */}
        <div className="hero-section">
          <div className="hero-gradient-box" style={{ background: slides[currentSlide].gradient }}>
            <div className="hero-content">
              <h1>{slides[currentSlide].title}</h1>
              <p>{slides[currentSlide].subtitle}</p>
              <button className="hero-shop-btn">{slides[currentSlide].buttonText}</button>
            </div>
          </div>
        </div>

        {/* PRE ORDER */}
        <section className="book-section">
          <h2>Pre Order</h2>
          <div className="book-row">
            {preOrderBooks.map((book) => (
              <BookCard key={book.id} book={book} addToCart={addToCart} loadingId={loadingId} />
            ))}
          </div>
        </section>

        {/* LATEST */}
        <section className="book-section">
          <h2>Latest Releases</h2>
          <div className="book-row">
            {latestReleases.map((book) => (
              <BookCard key={book.id} book={book} addToCart={addToCart} loadingId={loadingId} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

/* ---------------- BOOK CARD ---------------- */
function BookCard({ book, addToCart, loadingId }) {
  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} />
      <h4>{book.title}</h4>
      <p>By {book.author}</p>
      <div className="book-price-row">
        <span>₹{book.price}</span>
        <button
          className="add-to-cart-btn"
          onClick={() => addToCart(book)}
          disabled={loadingId === book.id}
        >
          {loadingId === book.id ? "Adding..." : "Add"}
        </button>
      </div>
    </div>
  );
}

export default Home;