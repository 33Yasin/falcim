import { generateCoffeeReading } from "../services/geminiService.js";
import { pool } from "../config/db.js"; // Veritabanı bağlantımızı ekledik

export const getFortuneReading = async (req, res) => {
  try {
    const { mood, promptText } = req.body;
    // Eğer multer bir dosya yakaladıysa, o dosya req.file içine düşer
    const imageFile = req.file;
    const userId = req.user.id;

    // Servisimize artık dosyayı da gönderiyoruz
    const fortune = await generateCoffeeReading(mood, promptText, imageFile);

    const insertQuery = `
            INSERT INTO readings (user_id, fortune_text, mood)
            VALUES ($1, $2, $3)
            RETURNING *;
        `;

    const dbResult = await pool.query(insertQuery, [userId, fortune, mood]);

    res.status(200).json({
      success: true,
      mesaj: "Falınız yorumlandı ve veritabanına başarıyla kaydedildi ☕",
      data: dbResult.rows[0],
    });
  } catch (error) {
    console.error("Controller Hatası:", error);
    res.status(500).json({ success: false, mesaj: error.message });
  }
};

export const getReadingHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const query = `
    SELECT * FROM readings 
    WHERE user_id = $1 
    ORDER BY created_at DESC;
`;

    const result = await pool.query(query, [userId]);

    res.status(200).json({
      success: true,
      count: result.rowCount,
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({ success: false, mesaj: error.message });
  }
};

export const deleteReading = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const deleteQuery = `
      DELETE FROM readings
      WHERE id = $1 AND user_id = $2
      RETURNING *;
    `;

    const result = await pool.query(deleteQuery, [id, userId]);

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, mesaj: "Okuma bulunamadı veya yetkiniz yok." });
    }

    res.status(200).json({
      success: true,
      mesaj: "Fal arşivi başarıyla silindi.",
      data: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({ success: false, mesaj: error.message });
  }
};
