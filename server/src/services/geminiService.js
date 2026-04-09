import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import dns from "node:dns"; // 1. DNS modülünü içe aktar

dns.setDefaultResultOrder("ipv4first"); // 2. IPv4'ü öncelikli yap

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateCoffeeReading = async (mood, promptText, imageFile) => {
  try {
    // Hem metin hem görüntü için güvenilir olan 1.5-flash kullan
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

    // Yapay zekaya kim olduğunu ve görevinin ne olduğunu anlatıyoruz
    const prompt = `Sen yüz yıllık tecrübeye sahip, gizemli, hafif eğlenceli ve bilge bir Türk kahvesi falcısısın. Klasik falcı klişelerini modern ve tatlı bir dille kullan.
    Kullanıcının ruh hali: ${mood || "belirtilmemiş"}. 
    ${promptText ? `Kullanıcının kendi yorumu/notu: ${promptText}` : "Lütfen fincandaki telve şekillerini detaylıca analiz ederek yorumla."}
    Buna göre bana samimi, mistik ve 3-4 paragraflık bir kahve falı yorumu yap.`;

    // İçerik dizisini hazırlıyoruz (Önce metin)
    const contentArray = [prompt];

    // Eğer kullanıcı bir FOTOĞRAF yüklediyse, onu Gemini'nin anlayacağı formata (Base64) çevirip diziye ekliyoruz
    if (imageFile) {
      const imagePart = {
        inlineData: {
          data: imageFile.buffer.toString("base64"),
          mimeType: imageFile.mimetype,
        },
      };
      contentArray.push(imagePart);
    }

    // Modeli çağırıyoruz (İçinde hem metin hem de -varsa- fotoğraf var!)
    const result = await model.generateContent(contentArray);
    const response = await result.response;

    return response.text();
  } catch (error) {
    console.error("Gemini API Hatası:", error);
    throw new Error("Fal bakarken kristal kürem bulandı, lütfen tekrar dene.");
  }
};
