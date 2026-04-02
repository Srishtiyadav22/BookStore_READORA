import axios from "axios";
import { useNavigate } from "react-router-dom";

function BookCard({ book }) {

  const navigate = useNavigate();

  const addToCart = async () => {

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    // ✅ NOT LOGGED IN
    if (!token || !userId) {
      alert("Please Sign Up / Login First");
      navigate("/signup");
      return;
    }

    // ✅ LOGGED IN
    try {
      await axios.post("http://localhost:5000/api/cart/add", {
        userId,
        book: {
          bookId: book.id,
          title: book.title,
          price: book.price,
        },
      });

      alert("Added to Cart ✅");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="book-card">
      <div className="book-img-holder">
        <img src={book.image} alt={book.title} />
      </div>

      <div className="book-details">
        <h4 className="book-title">{book.title}</h4>
        <p className="book-author">By {book.author}</p>

        <div className="book-price-row">
          <span className="book-price">₹{book.price}</span>

          {/* ✅ AUTH CHECK BUTTON */}
          <button className="add-to-cart-btn" onClick={addToCart}>
            Add
          </button>

        </div>
      </div>
    </div>
  );
}