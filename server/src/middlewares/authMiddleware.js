import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  // Frontend bileti "Authorization: Bearer <token>" şeklinde gönderecek
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(403)
      .json({
        success: false,
        mesaj: "Bu işlemi yapmak için giriş yapmalısın.",
      });
  }

  const token = authHeader.split(" ")[1]; // "Bearer" kelimesini atıp sadece bileti alıyoruz

  try {
    // Bileti sahte mi, süresi dolmuş mu kontrol ediyoruz
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Bilet geçerliyse, içindeki user ID'sini İSTEĞİN (req) içine koyuyoruz
    req.user = decoded;

    // Bir sonraki aşamaya (Controller'a) geçiş izni ver
    next();
  } catch (error) {
    return res
      .status(401)
      .json({
        success: false,
        mesaj: "Oturum süreniz dolmuş veya geçersiz bilet.",
      });
  }
};
