import { generateCoffeeReading } from "../services/geminiService.js";
import { pool } from "../config/db.js"; // Veritabanı bağlantımızı ekledik

export const getFortuneReading = async (req, res) => {
  try {
    const { mood, promptText } = req.body;

    // 1. Gemini'den fal yorumunu alıyoruz
    const fortune = await generateCoffeeReading(mood, promptText);

    // 2. pgAdmin'den kopyaladığın Test Kullanıcısı ID'sini buraya yapıştır!
    // (İleride bu ID'yi req.user.id üzerinden dinamik alacağız)
    const testUserId = "dc0f58ac-791f-4803-9ea4-2e8ff9e8dd13";

    // 3. Veritabanına kaydetme işlemi (SQL Sorgusu)
    // $1, $2 mantığı, SQL Injection saldırılarına karşı profesyonel bir korumadır.
    const insertQuery = `
            INSERT INTO readings (user_id, fortune_text, mood)
            VALUES ($1, $2, $3)
            RETURNING *;
        `;

    // Sorguyu çalıştırıyoruz
    const dbResult = await pool.query(insertQuery, [testUserId, fortune, mood]);

    // 4. Kullanıcıya başarılı cevabı (ve veritabanına kaydolan veriyi) dönüyoruz
    res.status(200).json({
      success: true,
      mesaj: "Falınız yorumlandı ve veritabanına başarıyla kaydedildi ☕",
      data: dbResult.rows[0], // Veritabanından dönen satır
    });
  } catch (error) {
    console.error("Controller Hatası:", error);
    res.status(500).json({
      success: false,
      mesaj: error.message,
    });
  }
};

export const getReadingHistory = async (req, res) => {
  try {
    // Şimdilik yine test kullanıcısı ID'sini kullanıyoruz
    const testUserId = "dc0f58ac-791f-4803-9ea4-2e8ff9e8dd13";

    const query = `
            SELECT * FROM readings 
            WHERE user_id = $1 
            ORDER BY created_at DESC;
        `;

    const result = await pool.query(query, [testUserId]);

    res.status(200).json({
      success: true,
      count: result.rowCount,
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({ success: false, mesaj: error.message });
  }
};
