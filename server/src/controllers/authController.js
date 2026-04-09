import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";

// 1. KAYIT OL (REGISTER)
export const register = async (req, res) => {
  try {
    const { email, password, displayName } = req.body;

    // Kullanıcı var mı kontrol et
    const userCheck = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    if (userCheck.rows.length > 0) {
      return res
        .status(400)
        .json({ success: false, mesaj: "Bu email zaten kullanılıyor." });
    }

    // Şifreyi Hash'le (Güvenlik)
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Veritabanına Kaydet
    const newUserQuery = `
            INSERT INTO users (email, password_hash, display_name) 
            VALUES ($1, $2, $3) 
            RETURNING id, email, display_name;
        `;
    const newUser = await pool.query(newUserQuery, [
      email,
      passwordHash,
      displayName,
    ]);

    // JWT Token (Bilet) Oluştur
    const token = jwt.sign({ id: newUser.rows[0].id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      success: true,
      mesaj: "Aramıza hoş geldin!",
      token,
      user: newUser.rows[0],
    });
  } catch (error) {
    console.error("Register Hatası:", error);
    res.status(500).json({ success: false, mesaj: "Sunucu hatası oluştu." });
  }
};

// 2. GİRİŞ YAP (LOGIN)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Kullanıcıyı Bul
    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email],
    );
    if (userResult.rows.length === 0) {
      return res
        .status(401)
        .json({ success: false, mesaj: "Email veya şifre hatalı." });
    }

    const user = userResult.rows[0];

    // Şifreyi Kontrol Et
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, mesaj: "Email veya şifre hatalı." });
    }

    // Token Oluştur
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      success: true,
      mesaj: "Giriş başarılı!",
      token,
      user: { id: user.id, email: user.email, display_name: user.display_name },
    });
  } catch (error) {
    console.error("Login Hatası:", error);
    res.status(500).json({ success: false, mesaj: "Sunucu hatası oluştu." });
  }
};
