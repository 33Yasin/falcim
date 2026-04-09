import axios from "axios";

const API_URL = "http://localhost:5000/api";

// --- YENİ: AXIOS INTERCEPTOR (Gümrük Memuru) ---
// Uygulamadan çıkan HER isteğin arasına girer ve bilet varsa ekler.
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("falcim_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);
// -----------------------------------------------

// 1. KAYIT OL (REGISTER)
export const registerUser = async (email, password, displayName) => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, {
      email,
      password,
      displayName,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.mesaj || "Kayıt olurken bir hata oluştu.";
  }
};

// 2. GİRİŞ YAP (LOGIN)
export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.mesaj || "Giriş yaparken bir hata oluştu.";
  }
};

// 3. FAL BAK (Mevcut Fonksiyon)
export const getFortune = async (formData) => {
  try {
    // Headers'ı FormData için özel ayarlıyoruz
    const response = await axios.post(`${API_URL}/read-coffee`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.mesaj || "Kristal küreyle bağlantı koptu.";
  }
};

// 4. GEÇMİŞ (Mevcut Fonksiyon)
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

// 5. FAL SİL (YENİ)
export const deleteHistory = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/history/${id}`);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.mesaj || "Geçmiş silinirken bir hata oluştu."
    );
  }
};
