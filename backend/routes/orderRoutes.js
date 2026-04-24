import express from "express";
import db  from "../config/db.js";

const router = express.Router();

/* GET */
router.get("/", (req, res) => {
  db.query("SELECT * FROM orders", (err, data) => {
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
      res.json({ message: "Order placed", id: result.insertId });
    }
  );
});

export default router;