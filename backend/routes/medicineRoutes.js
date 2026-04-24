import express from "express";
import db  from "../config/db.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Medicines
 */

/**
 * @swagger
 * /api/medicines:
 *   get:
 *     summary: Get all medicines
 *     tags: [Medicines]
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", (req, res) => {});

/**
 * @swagger
 * /api/medicines:
 *   post:
 *     summary: Add medicine
 *     tags: [Medicines]
 */
router.post("/", (req, res) => {
  console.log(req.body); // debug

  res.status(200).json({ message: "Working" });
});

/**
 * @swagger
 * /api/medicines/{id}:
 *   put:
 *     summary: Update medicine
 *     tags: [Medicines]
 */
router.put("/:id", (req, res) => {});

/**
 * @swagger
 * /api/medicines/{id}:
 *   delete:
 *     summary: Delete medicine
 *     tags: [Medicines]
 */
router.delete("/:id", (req, res) => {});

/* GET ALL */
router.get("/", (req, res) => {
  db.query("SELECT * FROM medicines", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

/* GET ONE */
router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM medicines WHERE id=?",
    [req.params.id],
    (err, data) => {
      res.json(data[0]);
    }
  );
});

/* CREATE */
router.post("/", (req, res) => {
  const { name, dosage, expiryDate, memberId } = req.body;

  db.query(
    "INSERT INTO medicines (name, dosage, expiryDate, memberId) VALUES (?, ?, ?, ?)",
    [name, dosage, expiryDate, memberId],
    (err, result) => {
      res.json({ message: "Added", id: result.insertId });
    }
  );
});

/* UPDATE */
router.put("/:id", (req, res) => {
  const { name, dosage, expiryDate, memberId } = req.body;

  db.query(
    "UPDATE medicines SET name=?, dosage=?, expiryDate=?, memberId=? WHERE id=?",
    [name, dosage, expiryDate, memberId, req.params.id],
    (err) => {
      res.json({ message: "Updated" });
    }
  );
});

/* DELETE */
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM medicines WHERE id=?",
    [req.params.id],
    (err) => {
      res.json({ message: "Deleted" });
    }
  );
});

export default router;