import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./config/db.js";

// Rotalarımızı import ediyoruz
import readingRoutes from "./routes/readingRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Rotalarını uygulamaya bağlıyoruz
app.use("/api/auth", authRoutes);
app.use("/api", readingRoutes);

app.get("/", (req, res) => {
  res.json({
    mesaj: "Kahve Falı API tıkır tıkır çalışıyor ☕ (Modern Import/Export)",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Sunucu http://localhost:${PORT} adresinde çalışıyor`);
});

// express → Sunucu ve route yönetimi
// cors → Farklı portlardan gelen frontend isteklerini kabul eder
// dotenv → Gizli bilgileri (.env) saklar ve okur
// express.json() → JSON verileri parse eder
// app.get("/") → Ana sayfa endpoint’i
// app.listen(PORT) → Sunucuyu başlatır
