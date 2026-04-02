const Cart = require("../models/Cart");

// Add to Cart
exports.addToCart = async (req, res) => {
  try {
    const { userId, book } = req.body;

    if (!userId || !book) {
      return res.status(400).json({ success: false, message: "Missing userId or book" });
    }

    // find user's cart
    let cart = await Cart.findOne({ userId });
    if (!cart) cart = new Cart({ userId, items: [] });

    // check if book exists
    const existingItem = cart.items.find((item) => item.bookId === book.bookId);
    if (existingItem) {
      existingItem.quantity += 1; // increment
    } else {
      cart.items.push({ ...book, quantity: 1 });
    }

    await cart.save();
    return res.status(200).json({ success: true, cart });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ success: false, message: "Failed to add item" });
  }
};