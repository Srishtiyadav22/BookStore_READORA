import { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const getCart = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return;

      try {
        const res = await axios.get(`http://localhost:5000/api/cart/${user._id}`);
        setCartItems(res.data.cart.items || []);
      } catch (err) {
        console.log(err);
      }
    };

    getCart();
  }, []);

  const handleBuy = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return alert("Login required");

      const total = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);

      await axios.post("http://localhost:5000/api/order/buy", {
        userId: user._id,
        items: cartItems,
        total,
      });

      alert("Order Placed ✅");
      setCartItems([]);
      localStorage.setItem("cartCount", 0);
      window.dispatchEvent(new Event("storage"));
    } catch (err) {
      console.log(err);
      alert("Failed to buy");
    }
  };

  const removeItem = async (bookId) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return alert("Login required");

      const res = await axios.post("http://localhost:5000/api/cart/remove", {
        userId: user._id,
        bookId,
      });

      if (res.data.success) {
        setCartItems(res.data.cart.items);
        localStorage.setItem("cartCount", res.data.cart.items.length);
        window.dispatchEvent(new Event("storage"));
      }
    } catch (err) {
      console.log(err);
      alert("Failed to remove item");
    }
  };

  const totalPrice = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Your Cart ({cartItems.length})</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.bookId}
              style={{
                border: "1px solid #ddd",
                padding: "12px",
                marginBottom: "12px",
              }}
            >
              <h4>{item.title}</h4>
              <p>Price: ₹{item.price}</p>
              <p>Qty: {item.quantity}</p>

              <button
                style={{
                  padding: "6px 12px",
                  background: "red",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  borderRadius: "4px",
                }}
                onClick={() => removeItem(item.bookId)}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total: ₹{totalPrice}</h3>

          <button
            onClick={handleBuy}
            style={{
              padding: "12px 20px",
              background: "green",
              color: "white",
              border: "none",
              cursor: "pointer",
              marginTop: "20px",
              fontSize: "16px",
            }}
          >
            Buy Now 🛒
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;