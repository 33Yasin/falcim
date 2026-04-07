import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getHistory } from "../services/api";

const History = () => {
  const [historyList, setHistoryList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sayfa ilk yüklendiğinde çalışacak olan React Hook'u
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getHistory();
        setHistoryList(data.data); // Backend'den gelen data dizisini state'e atıyoruz
      } catch (err) {
        setError(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, []); // Boş dizi, bu işlemin sadece sayfa açıldığında 1 kere yapılmasını sağlar

  // Tarihi güzel bir formata çeviren yardımcı fonksiyon
  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString("tr-TR", options);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-amber-50 font-sans pb-12">
      <Navbar />

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <h2 className="text-3xl font-light mb-8 text-center text-amber-200">
          Geçmiş Fallarım 📜
        </h2>

        {isLoading && (
          <p className="text-center text-slate-400 animate-pulse">
            Tozlu sayfalar karıştırılıyor...
          </p>
        )}
        {error && <p className="text-center text-red-400">{error}</p>}

        {/* Fal yoksa gösterilecek mesaj */}
        {!isLoading && historyList.length === 0 && !error && (
          <div className="text-center text-slate-400 mt-10">
            <p className="text-xl mb-4">Henüz hiç fal baktırmamışsın.</p>
            <p>Fincanını kapatıp yeni bir niyet tutmaya ne dersin?</p>
          </div>
        )}

        {/* Falları Listeleme Alanı (Grid Yapısı) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {historyList.map((item) => (
            <div
              key={item.id}
              className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 shadow-xl hover:border-amber-700/50 transition-colors flex flex-col h-full"
            >
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-700">
                <span className="text-sm text-amber-500/80 bg-amber-500/10 px-3 py-1 rounded-full">
                  {item.mood}
                </span>
                <span className="text-xs text-slate-400">
                  {formatDate(item.created_at)}
                </span>
              </div>
              {/* Falların sadece ilk 150 karakterini gösteriyoruz, fazlası için üç nokta (...) koyuyoruz */}
              <p className="text-slate-300 text-sm leading-relaxed flex-grow">
                {item.fortune_text.length > 150
                  ? item.fortune_text.substring(0, 150) + "..."
                  : item.fortune_text}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default History;
