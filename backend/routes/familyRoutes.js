import express from "express";
import db  from "../config/db.js";

const router = express.Router();

/* GET */
router.get("/", (req, res) => {
  db.query("SELECT * FROM family", (err, data) => {
    res.json(data);
  });
});

/* CREATE */
router.post("/", (req, res) => {
  const { name, age, relationship } = req.body;

  db.query(
    "INSERT INTO family (name, age, relationship) VALUES (?, ?, ?)",
    [name, age, relationship],
    (err, result) => {
      res.json({ message: "Added", id: result.insertId });
    }
  );
});

/* UPDATE */
router.put("/:id", (req, res) => {
  const { name, age, relationship } = req.body;

  db.query(
    "UPDATE family SET name=?, age=?, relationship=? WHERE id=?",
    [name, age, relationship, req.params.id],
    () => res.json({ message: "Updated" })
  );
});

/* DELETE */
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM family WHERE id=?", [req.params.id], () =>
    res.json({ message: "Deleted" })
  );
});

export default router;