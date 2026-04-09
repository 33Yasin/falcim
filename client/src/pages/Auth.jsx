import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../services/api";
import Navbar from "../components/Navbar";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");

  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      let data;
      if (isLogin) {
        data = await loginUser(email, password);
      } else {
        data = await registerUser(email, password, displayName);
      }

      localStorage.setItem("falcim_token", data.token);
      localStorage.setItem("falcim_user", JSON.stringify(data.user));

      navigate("/");
      window.location.reload();
    } catch (err) {
      setError(typeof err === "string" ? err : err.message || "Bir hata oluştu");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-[#2C2A3D] font-sans relative overflow-hidden flex flex-col">
      <div className="relative z-20">
        <Navbar />
      </div>

      <main className="container mx-auto px-6 max-w-6xl relative z-10 flex-grow flex items-center justify-center py-12">
        <div className="w-full max-w-lg bg-white p-8 md:p-12 rounded-[3rem] shadow-[0_8px_30px_-4px_rgba(0,0,0,0.05)] border border-gray-50 relative overflow-hidden">
          
          {/* Subtle Decorative Elements */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#EBE8F3] rounded-full blur-[60px] opacity-60 -mr-10 -mt-10 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#F7E7B4] rounded-full blur-[60px] opacity-40 -ml-10 -mb-10 pointer-events-none"></div>

          <div className="relative z-10">
            <div className="text-center mb-10">
              <div className="w-12 h-12 mx-auto bg-[#EBE8F3] text-[#6B5B95] rounded-2xl flex items-center justify-center text-xl mb-4">
                {isLogin ? "🗝️" : "✨"}
              </div>
              <h2 className="text-3xl font-bold text-[#1F1E24] mb-2">
                {isLogin ? "Tekrar Hoş Geldiniz" : "Yolculuğa Başlayın"}
              </h2>
              <p className="font-serif italic text-[#6B5B95] text-lg">
                {isLogin ? "Berraklık tapınağı sizi bekliyor." : "Geleceğiniz, her yudumda."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div>
                  <label className="block text-[#747182] mb-2 text-sm font-medium">
                    Adınız / Lakabınız
                  </label>
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full bg-[#F8F9FA] border-none rounded-2xl p-4 text-[#2C2A3D] text-sm focus:ring-2 focus:ring-[#6B5B95] focus:outline-none transition-all placeholder-gray-400"
                    placeholder="Size nasıl hitap edelim?"
                  />
                </div>
              )}

              <div>
                <label className="block text-[#747182] mb-2 text-sm font-medium">
                  E-posta Adresi
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F8F9FA] border-none rounded-2xl p-4 text-[#2C2A3D] text-sm focus:ring-2 focus:ring-[#6B5B95] focus:outline-none transition-all placeholder-gray-400"
                  placeholder="ornek@ethereal.com"
                />
              </div>

              <div>
                <label className="block text-[#747182] mb-2 text-sm font-medium">
                  Şifre
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#F8F9FA] border-none rounded-2xl p-4 text-[#2C2A3D] text-sm focus:ring-2 focus:ring-[#6B5B95] focus:outline-none transition-all placeholder-gray-400"
                  placeholder="Gizli kelimeniz"
                />
              </div>

              {error && (
                <div className="w-full p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm animate-fade-in text-center font-medium">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#6B5B95] hover:bg-[#584980] text-white py-4 rounded-full font-medium transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 mt-2 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isLoading ? "Bekleniyor..." : isLogin ? "Geleceğe Adım At" : "Ücretsiz Kayıt Ol"}
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-[#747182]">
              {isLogin ? "Kahinle tanışmadınız mı? " : "Zaten bizimle misiniz? "}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError(null);
                }}
                className="text-[#6B5B95] font-semibold hover:text-[#584980] focus:outline-none transition-colors"
              >
                {isLogin ? "Buradan katılın." : "Buradan giriş yapın."}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Auth;
