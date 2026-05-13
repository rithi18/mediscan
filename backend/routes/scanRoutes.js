import express from "express";

const router = express.Router();

/* SCAN */

router.post("/", (req, res) => {
  res.json({
    name: "Zincovit",
    use: "Vitamin supplement",
    sideEffects: "Mild nausea"
  });
});

export default router;