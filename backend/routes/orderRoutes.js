import express from "express";
import db from "../config/db.js";

const router = express.Router();

/* GET */
router.get("/", (req, res) => {
  db.query("SELECT * FROM orders", (err, data) => {
    if (err) {
      console.error("GET /api/orders error:", err);
      return res.status(500).json({ error: err.message, message: "Database error, please ensure 'orders' table exists" });
    }
    res.json(data);
  });
});

/* CREATE */
router.post("/", (req, res) => {
  const { name, quantity } = req.body;

  db.query(
    "INSERT INTO orders (name, quantity) VALUES (?, ?)",
    [name, quantity],
    (err, result) => {
      if (err) {
        console.error("POST /api/orders error:", err);
        return res.status(500).json({ error: err.message, message: "Failed to place order. Does the 'orders' table exist?" });
      }
      res.json({ message: "Order placed", id: result.insertId });
    }
  );
});

export default router;