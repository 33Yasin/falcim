import pg from "pg";
import dotenv from "dotenv";

// Ortam değişkenlerini yüklüyoruz
dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on("connect", () => {
  console.log("Veritabanına başarıyla bağlanıldı 🐘 (ESM ile)");
});

export { pool };
