const express = require("express");
const router = express.Router();

router.post("/buy", (req, res) => {
  try {
    const { userId, items, total } = req.body;
    console.log("ORDER SUCCESS:", userId, items, total);

    res.status(200).json({ success: true, message: "Order placed successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Order failed" });
  }
});

module.exports = router;