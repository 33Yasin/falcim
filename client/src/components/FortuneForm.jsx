import React from "react";

const FortuneForm = ({
  mood,
  setMood,
  promptText,
  setPromptText,
  onSubmit,
  isLoading,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="w-full bg-slate-800/50 p-6 rounded-2xl shadow-xl border border-slate-700 mb-8"
    >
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

      <div className="mb-6">
        <label className="block text-amber-200 mb-2 font-medium">
          Fincanında ne görüyorsun?
        </label>
        <textarea
          value={promptText}
          onChange={(e) => setPromptText(e.target.value)}
          placeholder="Örn: Fincanın dibinde koca bir dağ var..."
          rows="3"
          className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all resize-none"
        ></textarea>
      </div>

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
