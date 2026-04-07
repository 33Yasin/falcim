import axios from "axios";

// Backend URL'mizi tek bir yerden yönetiyoruz
const API_URL = "http://localhost:5000/api";

export const getFortune = async (mood, promptText) => {
  try {
    const response = await axios.post(`${API_URL}/read-coffee`, {
      mood,
      promptText,
    });
    return response.data; // Başarılıysa datayı dön
  } catch (error) {
    // Hata yönetimini de serviste hallediyoruz
    throw (
      error.response?.data?.mesaj ||
      "Kristal küreyle bağlantı koptu. Lütfen tekrar dene."
    );
  }
};

export const getHistory = async () => {
  try {
    const response = await axios.get(`${API_URL}/history`);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.mesaj || "Geçmiş fallar kristal küreye yansımadı."
    );
  }
};
