import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import orderRoutes from "./routes/orderRoutes.js";
import scanRoutes from "./routes/scanRoutes.js";


import swaggerUi from "swagger-ui-express";
import swaggerJsDoc from "swagger-jsdoc";
import multer from "multer";
import { verifyToken } from "./middleware/auth.js";
// ROUTES
import authRoutes from "./routes/authRoutes.js";
import familyRoutes from "./routes/familyRoutes.js";
import medicineRoutes from "./routes/medicineRoutes.js";

dotenv.config();

const app = express(); // ✅ MUST BE FIRST
const upload = multer({ dest: "uploads/" });

/* =========================
   📷 IMAGE SCAN ROUTE
========================= */
app.post("/api/scan", upload.single("image"), (req, res) => {
  try {
    // 🔥 TEMP: fake detection
    const result = {
      name: "Paracetamol",
      use: "Pain relief and fever reduction",
      sideEffects: "Nausea, liver damage (overdose)",
    };

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Scan failed" });
  }
});
/* =========================
   🔥 MIDDLEWARE
========================= */
app.use(cors());
app.use(express.json());

/* =========================
   🔥 SWAGGER CONFIG
========================= */
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "MediScan API",
      version: "1.0.0",
      description: "Medical Scanner Backend API",
    },

    servers: [
      {
        url: "http://localhost:5000",
      },
    ],

    // ✅ CLEAN GROUPING (NO DEFAULT)
    tags: [
      { name: "User", description: "User Table Operations" },
      { name: "Family", description: "Family Table Operations" },
      { name: "Medicines", description: "Medicines Table Operations" },
    ],
  },

   apis: ["./routes/*.js"], // 👈 reads all route swagger comments
};

const specs = swaggerJsDoc(options);

// Swagger UI route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

/* =========================
   🚀 ROUTES
========================= */
app.use("/api/auth", authRoutes); 
app.use("/api/family", familyRoutes);
app.use("/api/medicine", medicineRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/scan", scanRoutes);
// ✅ IMPORTANT: match Swagger paths
app.use("/api/medicines", verifyToken, medicineRoutes);
app.use("/api/family", verifyToken, familyRoutes);
app.use("/api/orders", verifyToken, orderRoutes);
app.use("/api/scan", verifyToken, scanRoutes);
/* =========================
   🧪 TEST ROUTE
========================= */
app.get("/", (req, res) => {
  res.send("🚀 API running...");
});

/* =========================
   🚀 START SERVER
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📄 Swagger Docs: http://localhost:${PORT}/api-docs`);
});



