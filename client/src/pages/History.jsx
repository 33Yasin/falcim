import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getHistory, deleteHistory } from "../services/api";

const History = () => {
  const [historyList, setHistoryList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFortune, setSelectedFortune] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchHistoryData();
  }, []);

  const fetchHistoryData = async () => {
    setIsLoading(true);
    try {
      const data = await getHistory();
      setHistoryList(data.data);
    } catch (err) {
      setError(typeof err === "string" ? err : err.message || "Bilinmeyen bir hata oluştu.");
    } finally {
      setIsLoading(false);
    }
  };

  const executeDelete = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    try {
      await deleteHistory(itemToDelete.id);
      setHistoryList((prev) => prev.filter((item) => item.id !== itemToDelete.id));
      if (selectedFortune && selectedFortune.id === itemToDelete.id) {
        setSelectedFortune(null);
      }
      setItemToDelete(null);
    } catch (err) {
      alert("Silinirken bir hata oluştu: " + (typeof err === "string" ? err : err.message));
    } finally {
      setIsDeleting(false);
    }
  };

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

  // Vücut kaydırmasını engelle/aç
  useEffect(() => {
    if (selectedFortune || itemToDelete) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [selectedFortune, itemToDelete]);

  return (
    <div className="min-h-screen text-[#2C2A3D] font-sans flex flex-col relative overflow-hidden bg-[#FDFCFD]">
      <div className="relative z-20">
        <Navbar />
      </div>

      <main className="container mx-auto px-6 max-w-6xl relative z-10 pt-12 pb-24 flex-grow">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h4 className="text-xs font-bold text-[#747182] tracking-widest mb-3 uppercase">GEÇMİŞ YORUMLAR</h4>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F1E24]">
              Fincanınızın <span className="font-serif italic text-[#6B5B95] font-normal">Arşivi.</span>
            </h2>
          </div>
          <p className="text-[#747182] text-sm max-w-sm">
            Eski kehanetleri ve okumaları inceleyerek zaman içindeki enerjinizin akışını keşfedin.
          </p>
        </div>

        {/* Decorative Blurs */}
        <div className="absolute top-20 right-0 w-64 h-64 bg-[#EBE8F3] rounded-full blur-[80px] opacity-40 pointer-events-none -mr-20"></div>
        <div className="absolute bottom-20 left-0 w-64 h-64 bg-[#F7E7B4] rounded-full blur-[80px] opacity-20 pointer-events-none -ml-20"></div>

        {isLoading && historyList.length === 0 && (
          <div className="py-20 text-center animate-pulse flex flex-col items-center">
            <span className="text-3xl mb-4">🔮</span>
            <p className="text-[#747182] font-medium">Tozlu sayfalar karıştırılıyor...</p>
          </div>
        )}

        {error && (
          <div className="w-full p-4 mb-8 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-center shadow-sm">
            {error}
          </div>
        )}

        {!isLoading && historyList.length === 0 && !error && (
          <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-[3rem] border border-gray-100 shadow-sm mt-10">
            <span className="text-5xl mb-6 block">🍃</span>
            <p className="text-[#1F1E24] font-bold text-xl mb-3">Arşiviniz şu an boş</p>
            <p className="text-[#747182] max-w-md mx-auto">
              Berraklık tapınağına adım atıp yeni bir niyet tutmaya ne dersiniz?
              Geleceğiniz keşfedilmeyi bekliyor.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {historyList.map((item) => (
            <div
              key={item.id}
              className="bg-white p-8 rounded-[2rem] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] border border-gray-50 flex flex-col h-full hover:shadow-[0_8px_30px_-4px_rgba(107,91,149,0.1)] transition-all relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FDFCFD] to-[#F8F6FA] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10 flex justify-between items-start mb-6 w-full">
                <div>
                  <span className="text-xs text-[#584980] bg-[#EBE8F3] px-3.5 py-1.5 rounded-full font-semibold tracking-wide border border-[#E2DEEE]">
                    {item.mood.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-xs font-medium text-[#747182]">
                    {formatDate(item.created_at)}
                  </span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setItemToDelete(item); }}
                    className="p-2 -mr-2 bg-[#F8F6FA] text-[#747182] rounded-full hover:bg-red-50 hover:text-red-500 transition-all border border-transparent hover:border-red-100 group/btn"
                    title="Sil"
                  >
                    <svg className="w-4 h-4 group-hover/btn:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="relative z-10 flex-grow">
                <p className="text-[#2C2A3D] text-sm leading-relaxed font-medium">
                  {item.fortune_text.length > 150
                    ? item.fortune_text.substring(0, 150) + "..."
                    : item.fortune_text}
                </p>
              </div>

              <div className="relative z-10 mt-6 pt-4 border-t border-gray-100/60">
                 <button 
                   onClick={() => setSelectedFortune(item)}
                   className="text-xs font-bold text-[#6B5B95] hover:text-[#584980] transition-colors flex items-center space-x-1"
                 >
                    <span>Devamını Oku</span>
                    <span>→</span>
                 </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Silme Onayı Modalı */}
      {itemToDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6" style={{ margin: 0 }}>
          <div 
            className="absolute inset-0 bg-[#2C2A3D]/40 backdrop-blur-sm transition-opacity" 
            onClick={() => !isDeleting && setItemToDelete(null)}
          ></div>
          <div className="bg-white rounded-[2rem] w-full max-w-md p-8 shadow-2xl relative z-10 animate-fade-in border border-gray-50 flex flex-col text-center">
            
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-6 border-4 border-red-50">
              🗑️
            </div>
            
            <h3 className="text-2xl font-bold text-[#1F1E24] mb-3">
              Falı Sil
            </h3>
            <p className="text-[#747182] font-medium leading-relaxed mb-8">
              Bu mistik anıyı arşivinizden tamamen silmek istediğinize emin misiniz? Bu işlem geri alınamaz.
            </p>
            
            <div className="flex space-x-3">
              <button 
                onClick={() => setItemToDelete(null)}
                disabled={isDeleting}
                className="flex-1 py-3 bg-[#EBE8F3] text-[#584980] hover:bg-[#E2DEEE] font-bold rounded-xl transition-colors disabled:opacity-50"
              >
                Vazgeç
              </button>
              <button 
                onClick={executeDelete}
                disabled={isDeleting}
                className="flex-1 py-3 bg-red-500 text-white hover:bg-red-600 shadow-md shadow-red-500/20 font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center"
              >
                {isDeleting ? "Siliniyor..." : "Evet, Sil"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal - Tam Görünüm */}
      {selectedFortune && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" style={{ margin: 0 }}>
          <div 
            className="absolute inset-0 bg-[#2C2A3D]/40 backdrop-blur-sm transition-opacity" 
            onClick={() => setSelectedFortune(null)}
          ></div>
          <div className="bg-white rounded-[2.5rem] w-full max-w-3xl p-8 md:p-12 shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto animate-fade-in border border-gray-50 flex flex-col">
            
            {/* Kapat Butonu */}
            <button 
              className="absolute top-6 right-6 w-10 h-10 bg-gray-50 text-[#747182] rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors z-20"
              onClick={() => setSelectedFortune(null)}
            >
              ✕
            </button>
            
            <div className="mb-8 flex flex-wrap justify-between items-center pr-12 gap-4 border-b border-gray-50 pb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#EBE8F3] flex items-center justify-center text-xl shadow-sm">
                   ✨
                </div>
                <span className="text-sm text-[#584980] bg-[#EBE8F3] px-4 py-1.5 rounded-full font-bold tracking-wide border border-[#E2DEEE]">
                  {selectedFortune.mood.toUpperCase()}
                </span>
              </div>
              <span className="text-sm font-semibold text-[#747182]">
                {formatDate(selectedFortune.created_at)}
              </span>
            </div>

            <div className="flex-grow">
               <h3 className="text-3xl md:text-4xl font-serif italic text-[#6B5B95] mb-8 relative inline-block">
                 Kahininizin Yorumu
                 <div className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-[#F7E7B4]"></div>
               </h3>
               
               <div className="space-y-6 text-[#2C2A3D] text-md md:text-lg leading-relaxed font-medium">
                 {selectedFortune.fortune_text.split("\n").map((paragraph, index) => (
                   <p key={index}>{paragraph}</p>
                 ))}
               </div>
            </div>
            
            <div className="mt-12 pt-6 border-t border-gray-50 flex justify-center space-x-4">
              <button 
                onClick={() => { setItemToDelete(selectedFortune); }}
                className="px-8 py-3 bg-red-50 text-red-500 hover:bg-red-100 font-bold rounded-2xl transition-colors border border-red-100"
              >
                Sil
              </button>
              <button 
                onClick={() => setSelectedFortune(null)}
                className="px-8 py-3 bg-[#EBE8F3] text-[#584980] hover:bg-[#E2DEEE] font-bold rounded-2xl transition-colors"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="container mx-auto px-6 max-w-6xl mt-auto border-t border-gray-100 pt-8 pb-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#747182] font-semibold tracking-wider uppercase relative z-10">
        <div className="mb-4 md:mb-0 text-[#584980] font-bold">Falcim</div>
        <div className="flex space-x-6">
          <span className="cursor-pointer hover:text-gray-900">Privacy</span>
          <span className="cursor-pointer hover:text-gray-900">Terms</span>
          <span className="cursor-pointer hover:text-gray-900">Ritual Guide</span>
          <span className="cursor-pointer hover:text-gray-900">Support</span>
        </div>
        <div className="mt-4 md:mt-0 text-[10px]">© 2026 FALCIM. TÜM HAKLARI SAKLIDIR.</div>
      </footer>
    </div>
  );
};

export default History;
