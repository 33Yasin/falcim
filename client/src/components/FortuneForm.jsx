import React from "react";

const FortuneForm = ({
  mood,
  setMood,
  promptText,
  setPromptText,
  readingMode,
  setReadingMode,
  imageFile,
  setImageFile,
  onSubmit,
  isLoading,
}) => {
  // Dosya seçildiğinde çalışacak fonksiyon
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="w-full bg-slate-800/50 p-6 rounded-2xl shadow-xl border border-slate-700 mb-8"
    >
      {/* SEKMELER (TABS) */}
      <div className="flex bg-slate-900 rounded-lg p-1 mb-6 border border-slate-700">
        <button
          type="button"
          onClick={() => setReadingMode("text")}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
            readingMode === "text"
              ? "bg-slate-700 text-amber-400 shadow"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          ✍️ Metinle Anlat
        </button>
        <button
          type="button"
          onClick={() => setReadingMode("image")}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
            readingMode === "image"
              ? "bg-slate-700 text-amber-400 shadow"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          📷 Fotoğraf Yükle
        </button>
      </div>

      {/* RUH HALİ (Her iki modda da ortak) */}
      <div className="mb-4">
        <label className="block text-amber-200 mb-2 font-medium">
          Şu anki Ruh Halin
        </label>
        <select
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
        >
          <option value="Heyecanlı">Heyecanlı</option>
          <option value="Huzurlu">Huzurlu</option>
          <option value="Karamsar">Karamsar</option>
          <option value="Aşık">Aşık</option>
          <option value="Kafası Karışık">Kafası Karışık</option>
        </select>
      </div>

      {/* MOD: METİN */}
      {readingMode === "text" && (
        <div className="mb-6 animate-fade-in">
          <label className="block text-amber-200 mb-2 font-medium">
            Fincanında ne görüyorsun?
          </label>
          <textarea
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            placeholder="Örn: Fincanın dibinde koca bir dağ var..."
            rows="3"
            required={readingMode === "text"}
            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all resize-none"
          ></textarea>
        </div>
      )}

      {/* MOD: FOTOĞRAF */}
      {/* MOD: FOTOĞRAF */}
      {readingMode === "image" && (
        <div className="mb-6 animate-fade-in">
          <label className="block text-amber-200 mb-2 font-medium">
            Fincanının Fotoğrafı
          </label>

          {/* FOTOĞRAF SEÇİLMEDİYSE (Yükleme Alanı) */}
          {!imageFile ? (
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-600 border-dashed rounded-lg cursor-pointer bg-slate-900 hover:bg-slate-800 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <span className="text-3xl mb-2">📸</span>
                  <p className="mb-2 text-sm text-slate-400">
                    <span className="font-semibold text-amber-400">
                      Yüklemek için tıkla
                    </span>{" "}
                    veya sürükle bırak
                  </p>
                  <p className="text-xs text-slate-500">
                    Sadece JPEG, PNG veya WebP
                  </p>
                </div>
                <input
                  type="file"
                  className="hidden"
                  accept="image/png, image/jpeg, image/webp"
                  onChange={handleImageChange}
                  required={readingMode === "image"}
                />
              </label>
            </div>
          ) : (
            // FOTOĞRAF SEÇİLDİYSE (Önizleme Alanı)
            <div className="flex flex-col items-center p-6 bg-slate-900/80 border border-slate-600 rounded-lg relative overflow-hidden">
              {/* Arka plan ışıltısı */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl"></div>

              {/* Resim Önizleme (URL.createObjectURL sihirli kısmı) */}
              <img
                src={URL.createObjectURL(imageFile)}
                alt="Fincan Önizleme"
                className="w-40 h-40 object-cover rounded-full border-4 border-amber-600 shadow-[0_0_20px_rgba(217,119,6,0.4)] mb-4 relative z-10"
              />

              <p className="text-sm text-green-400 mb-4 truncate max-w-[250px] relative z-10">
                {imageFile.name}
              </p>

              {/* Sil / Değiştir Butonu */}
              <button
                type="button"
                onClick={() => setImageFile(null)}
                className="text-sm bg-red-900/40 hover:bg-red-800/80 text-red-300 py-2 px-6 rounded-lg transition-colors border border-red-900/50 relative z-10"
              >
                🗑️ Fotoğrafı Kaldır
              </button>
            </div>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-4 rounded-xl font-bold text-slate-900 shadow-[0_0_15px_rgba(217,119,6,0.3)] transition-all transform hover:scale-[1.02] ${
          isLoading
            ? "bg-slate-500 cursor-not-allowed"
            : "bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500"
        }`}
      >
        {isLoading ? "Mistik Güçler Çağrılıyor... 🔮" : "Fincanımı Yorumla ☕"}
      </button>
    </form>
  );
};

export default FortuneForm;
