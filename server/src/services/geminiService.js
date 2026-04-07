import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import dns from "node:dns"; // 1. DNS modülünü içe aktar

dns.setDefaultResultOrder("ipv4first"); // 2. IPv4'ü öncelikli yap
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateCoffeeReading = async (mood, promptText) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-lite",
      systemInstruction:
        "Sen yüz yıllık tecrübeye sahip, gizemli, hafif eğlenceli ve bilge bir Türk kahvesi falcısısın. Klasik falcı klişelerini (3 vakte kadar, deniz aşırı yol vb.) modern ve tatlı bir dille kullan.",
    });

    // Kullanıcının verilerini "kullanıcı mesajı" olarak hazırlıyoruz.
    const userMessage = `Kullanıcının ruh hali: ${mood || "belirtilmemiş"}. \nKullanıcıdan gelen not/fincan durumu: ${promptText || "sadece fincanı kapattım"}. \nBuna göre bana samimi, mistik ve 3-4 paragraflık bir kahve falı yorumu yap.`;

    // Modeli çağırıp cevabı alıyoruz
    const result = await model.generateContent(userMessage);
    const response = await result.response;

    return response.text();
  } catch (error) {
    console.error("Gemini API Hatası:", error);
    throw new Error("Fal bakarken kristal kürem bulandı, lütfen tekrar dene.");
  }
};
