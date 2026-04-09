import React, { useState, useRef, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getFortune } from "../services/api";

const Home = () => {
  const [mood, setMood] = useState(null);
  const [selectedMethod, setSelectedMethod] = useState(null); // 'image' veya 'text'
  const [promptText, setPromptText] = useState("");
  const [fortune, setFortune] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [activeStep, setActiveStep] = useState(1);
  
  const fileInputRef = useRef(null);

  const moods = ["HUZURLU", "HEYECANLI", "KARAMSAR", "AŞIK", "KAFASI KARIŞIK"];

  // Metin ile fal
  const handleTextSubmit = async () => {
    if (!promptText.trim()) {
      setError("Lütfen ne gördüğünü tasvir et!");
      return;
    }
    await fetchFortune("text", null);
  };

  // Görüntü ile fal
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
      setImageFile(file); // Sadece önizleme yap, gönderme butonuna basınca gitsin
      setError(null);
    }
  };

  const handleImageSubmit = async () => {
    if (!imageFile) {
      setError("Lütfen bir fincan fotoğrafı yükleyin!");
      return;
    }
    await fetchFortune("image", imageFile);
  };

  const handleMoodSelect = (selectedMood) => {
    setMood(selectedMood);
    setError(null);
    setActiveStep(2);
  };

  const handleMethodSelect = (method) => {
    setSelectedMethod(method);
    setError(null);
    setActiveStep(3);
  };

  const fetchFortune = async (mode, file) => {
    if (!mood) {
      setError("Lütfen önce ruh halinizi seçin.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setFortune(null);

    try {
      const formData = new FormData();
      const formattedMood = mood.charAt(0).toUpperCase() + mood.slice(1).toLowerCase();
      formData.append("mood", formattedMood);

      if (mode === "text") {
        formData.append("promptText", promptText);
      } else if (mode === "image") {
        formData.append("image", file);
      }

      const data = await getFortune(formData);
      setFortune(data.data.fortune_text);
      setActiveStep(4); // Başarılı olduğunda 4. sekmeye (tab'a) geç

    } catch (err) {
      setError(typeof err === "string" ? err : err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTabClick = (stepIndex) => {
    // Gelecekteki adımlara atlamayı engelle
    if (stepIndex === 2 && !mood) return;
    if (stepIndex === 3 && (!mood || !selectedMethod)) return;
    if (stepIndex === 4 && (!fortune && !isLoading)) return;
    setActiveStep(stepIndex);
  };

  return (
    <div className="min-h-screen text-[#2C2A3D] font-sans pb-24 relative overflow-hidden bg-gradient-to-b from-[#FDFCFD] to-[#F8F6FA]">
      {/* Mystical Background Orbs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#EBE8F3] rounded-full blur-[120px] opacity-40 pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F7E7B4] rounded-full blur-[120px] opacity-20 pointer-events-none translate-y-1/3 -translate-x-1/3"></div>

      {/* Navbar overlay */}
      <div className="relative z-20">
        <Navbar />
      </div>

      <main className="container mx-auto px-4 sm:px-6 max-w-5xl relative z-10 pt-16 min-h-[75vh]">
        
        {/* Başlık */}
        <div className="text-center mb-16 relative">
          <div className="inline-block relative">
            <h4 className="text-xs font-bold text-[#6B5B95] tracking-[0.2em] mb-4 uppercase bg-[#EBE8F3]/50 px-4 py-1.5 rounded-full backdrop-blur-sm border border-[#6B5B95]/10 inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6B5B95] animate-pulse"></span>
              RİTÜEL
            </h4>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-[#1F1E24] mb-4 tracking-tight">
            Berraklık <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#6B5B95] to-[#B89C33]">Kapısı</span>
          </h2>
          <p className="text-[#747182] text-md md:text-lg max-w-lg mx-auto font-medium">
            Geleceğiniz fincanınızda saklı. Kadim bilgeliğe ulaşmak için rehberimizi takip edin.
          </p>
        </div>

        {error && (
             <div className="w-full max-w-xl mx-auto p-4 mb-10 bg-red-50/80 backdrop-blur-sm border border-red-200/50 rounded-2xl text-red-600 shadow-sm transition-all text-center flex items-center justify-center gap-3">
               <span className="text-xl">⚠️</span> {error}
             </div>
        )}

        {/* Tab Navigation (Adımlar) */}
        <div className="flex justify-center items-center mb-16 relative w-full max-w-3xl mx-auto">
            {/* Arka plan çizgisi */}
            <div className="absolute top-6 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-[#EBE8F3] to-transparent -translate-y-1/2 z-0 hidden sm:block"></div>
            
            <div className="w-full flex justify-between z-10 px-2 sm:px-8">
                {/* Tab 1 */}
                <button 
                  onClick={() => handleTabClick(1)}
                  className={`flex flex-col items-center group transition-all duration-500 ease-in-out ${activeStep === 1 ? 'scale-110 translate-y-0' : activeStep > 1 ? 'opacity-80 hover:opacity-100 hover:-translate-y-1' : 'opacity-40 cursor-not-allowed grayscale'}`}
                >
                    <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-bold text-lg mb-4 transition-all duration-500 ${
                        activeStep === 1 ? 'bg-gradient-to-br from-[#6B5B95] to-[#584980] text-white shadow-[0_8px_20px_-6px_rgba(107,91,149,0.5)] ring-4 ring-[#EBE8F3]' : activeStep > 1 ? 'bg-white text-[#6B5B95] border border-[#EBE8F3] shadow-sm' : 'bg-gray-50/50 text-gray-400 border border-gray-100'
                    }`}>
                        1
                    </div>
                    <span className={`text-[10px] md:text-xs font-bold uppercase tracking-wider transition-colors ${activeStep === 1 ? 'text-[#6B5B95]' : activeStep > 1 ? 'text-[#1F1E24]' : 'text-gray-400'}`}>Ruh Hali</span>
                </button>

                {/* Tab 2 */}
                <button 
                  onClick={() => handleTabClick(2)}
                  className={`flex flex-col items-center group transition-all duration-500 ease-in-out ${activeStep === 2 ? 'scale-110 translate-y-0' : activeStep > 2 || mood ? 'opacity-80 hover:opacity-100 hover:-translate-y-1' : 'opacity-40 cursor-not-allowed grayscale'}`}
                >
                    <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-bold text-lg mb-4 transition-all duration-500 ${
                        activeStep === 2 ? 'bg-gradient-to-br from-[#6B5B95] to-[#584980] text-white shadow-[0_8px_20px_-6px_rgba(107,91,149,0.5)] ring-4 ring-[#EBE8F3]' : activeStep > 2 ? 'bg-white text-[#6B5B95] border border-[#EBE8F3] shadow-sm' : 'bg-gray-50/50 text-gray-400 border border-gray-100'
                    }`}>
                        2
                    </div>
                    <span className={`text-[10px] md:text-xs font-bold uppercase tracking-wider transition-colors ${activeStep === 2 ? 'text-[#6B5B95]' : activeStep > 2 ? 'text-[#1F1E24]' : 'text-gray-400'}`}>Yöntem Seç</span>
                </button>

                {/* Tab 3 */}
                <button 
                  onClick={() => handleTabClick(3)}
                  className={`flex flex-col items-center group transition-all duration-500 ease-in-out ${activeStep === 3 ? 'scale-110 translate-y-0' : activeStep > 3 || selectedMethod ? 'opacity-80 hover:opacity-100 hover:-translate-y-1' : 'opacity-40 cursor-not-allowed grayscale'}`}
                >
                    <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-bold text-lg mb-4 transition-all duration-500 ${
                        activeStep === 3 ? 'bg-gradient-to-br from-[#6B5B95] to-[#584980] text-white shadow-[0_8px_20px_-6px_rgba(107,91,149,0.5)] ring-4 ring-[#EBE8F3]' : activeStep > 3 ? 'bg-white text-[#6B5B95] border border-[#EBE8F3] shadow-sm' : 'bg-gray-50/50 text-gray-400 border border-gray-100'
                    }`}>
                        3
                    </div>
                    <span className={`text-[10px] md:text-xs font-bold uppercase tracking-wider transition-colors ${activeStep === 3 ? 'text-[#6B5B95]' : activeStep > 3 ? 'text-[#1F1E24]' : 'text-gray-400'}`}>Gönder</span>
                </button>

                {/* Tab 4 */}
                <button 
                  onClick={() => handleTabClick(4)}
                  className={`flex flex-col items-center group transition-all duration-500 ease-in-out ${activeStep === 4 ? 'scale-110 translate-y-0' : fortune ? 'opacity-80 hover:opacity-100 hover:-translate-y-1' : 'opacity-40 cursor-not-allowed grayscale'}`}
                >
                    <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-bold text-lg mb-4 transition-all duration-500 ${
                        activeStep === 4 ? 'bg-gradient-to-br from-[#6B5B95] to-[#584980] text-white shadow-[0_8px_20px_-6px_rgba(107,91,149,0.5)] ring-4 ring-[#EBE8F3]' : fortune ? 'bg-white text-[#6B5B95] border border-[#EBE8F3] shadow-sm' : 'bg-gray-50/50 text-gray-400 border border-gray-100'
                    }`}>
                        4
                    </div>
                    <span className={`text-[10px] md:text-xs font-bold uppercase tracking-wider transition-colors ${activeStep === 4 ? 'text-[#6B5B95]' : fortune ? 'text-[#1F1E24]' : 'text-gray-400'}`}>Sonuç</span>
                </button>
            </div>
        </div>

        {/* Tab İçerikleri */}
        <div className="relative min-h-[450px]">
        
          {/* İÇERİK 1: Ruh Hali */}
          {activeStep === 1 && (
            <div className="animate-fade-in max-w-2xl mx-auto flex flex-col items-center p-10 md:p-14 bg-white/60 backdrop-blur-xl rounded-[3rem] border border-white/40 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.05)]">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#F7E7B4] to-[#F1D78E] flex items-center justify-center text-4xl mb-8 shadow-inner ring-8 ring-white">
                 🧘‍♀️
              </div>
              <h3 className="text-3xl font-bold text-[#1F1E24] mb-4">Şu anki enerjin nasıl?</h3>
              <p className="text-[#747182] text-md mb-12 text-center max-w-md leading-relaxed font-medium">Kader ağları hissiyatınla şekillenir. Kahinin doğru frekansı yakalayabilmesi için kalbinden geçeni seç.</p>
              
              <div className="flex flex-wrap justify-center gap-4">
                {moods.map((m) => (
                  <button
                    key={m}
                    onClick={() => handleMoodSelect(m)}
                    className={`px-8 py-4 rounded-2xl text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                      mood === m 
                        ? 'bg-gradient-to-r from-[#6B5B95] to-[#584980] text-white shadow-[0_8px_20px_-6px_rgba(107,91,149,0.5)] -translate-y-1' 
                        : 'bg-white border border-gray-100 text-[#747182] hover:bg-gray-50 hover:border-gray-200 hover:text-[#1F1E24] shadow-sm hover:shadow-md'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* İÇERİK 2: Yöntem Seç } */}
          {activeStep === 2 && (
            <div className="animate-fade-in max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h3 className="text-3xl font-bold text-[#1F1E24] mb-3">Nasıl devam etmek istersin?</h3>
                  <p className="text-[#747182] text-md font-medium">Fotoğrafını çek ya da hislerini kendi cümlelerinle anlat.</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                  {/* Capture Moment Yöntemi */}
                  <div 
                    onClick={() => handleMethodSelect('image')}
                    className={`bg-white/80 backdrop-blur-lg rounded-[3rem] p-10 md:p-12 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.05)] border ${selectedMethod === 'image' ? 'border-[#6B5B95] ring-4 ring-[#6B5B95]/10' : 'border-white'} flex flex-col items-center hover:-translate-y-2 transition-all duration-300 cursor-pointer group relative overflow-hidden`}
                  >
                     <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#F8F6FA] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                     <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-[#EBE8F3] to-[#D5CFE1] text-[#6B5B95] flex items-center justify-center text-4xl mb-8 shadow-inner ring-8 ring-white group-hover:scale-110 transition-transform duration-500">
                       📸
                     </div>
                     <h3 className="relative z-10 text-2xl font-bold mb-4 text-center text-[#1F1E24]">Anı Yakala</h3>
                     <p className="relative z-10 text-[#747182] text-md leading-relaxed text-center font-medium">
                       Fincanının detaylı bir fotoğrafını yükle. Görüntü motorumuz okusun.
                     </p>
                  </div>

                  {/* Describe Vision Yöntemi */}
                  <div 
                    onClick={() => handleMethodSelect('text')}
                    className={`bg-white/80 backdrop-blur-lg rounded-[3rem] p-10 md:p-12 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.05)] border ${selectedMethod === 'text' ? 'border-[#B89C33] ring-4 ring-[#B89C33]/10' : 'border-white'} flex flex-col items-center hover:-translate-y-2 transition-all duration-300 cursor-pointer group relative overflow-hidden`}
                  >
                     <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#fdfcf3] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                     <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-[#F7E7B4] to-[#E9D596] text-[#B89C33] flex items-center justify-center text-4xl mb-8 shadow-inner ring-8 ring-white group-hover:scale-110 transition-transform duration-500">
                       ✍️
                     </div>
                     <h3 className="relative z-10 text-2xl font-bold mb-4 text-center text-[#1F1E24]">Tasvir Et</h3>
                     <p className="relative z-10 text-[#747182] text-md leading-relaxed text-center font-medium">
                       Sembolleri kendi cümlelerinle anlat. Doğal dil motorumuz yorumlasın.
                     </p>
                  </div>
                </div>
            </div>
          )}

          {/* İÇERİK 3: Ritüeli Tamamla (İçerik Gir) */}
          {activeStep === 3 && (
            <div className="animate-fade-in max-w-3xl mx-auto bg-white/90 backdrop-blur-xl rounded-[3rem] p-10 md:p-14 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#FDFCFD] to-[#F8F6FA] pointer-events-none"></div>
                <div className="relative z-10 flex flex-col h-full items-center text-center">
                   
                   {selectedMethod === 'image' && (
                     <>
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#EBE8F3] to-[#D5CFE1] text-[#6B5B95] flex items-center justify-center text-4xl mb-8 shadow-inner ring-8 ring-white">
                          📸
                        </div>
                        <h3 className="text-3xl font-bold mb-4 text-[#1F1E24]">Fincanını Göster</h3>
                        
                        {!previewImage && (
                          <p className="text-[#747182] mb-10 text-md leading-relaxed mx-auto max-w-md font-medium">
                            Kadim sırlar aydınlıkta belirginleşir. Fincanının net bir fotoğrafını yükle.
                          </p>
                        )}
                        
                        <div 
                          className={`w-full max-w-md mb-8 relative rounded-3xl overflow-hidden transition-all duration-500 ${previewImage ? 'border-4 border-white shadow-xl' : 'border-2 border-dashed border-[#EBE8F3] hover:border-[#6B5B95] bg-gray-50/50 hover:bg-gray-50 py-12 cursor-pointer group'}`}
                          onClick={() => !previewImage && fileInputRef.current?.click()}
                        >
                          {previewImage ? (
                            <img src={previewImage} alt="Yüklenen fincan fotoğrafı" className="w-full h-64 object-cover" />
                          ) : (
                            <div className="flex flex-col items-center justify-center text-[#747182] group-hover:text-[#6B5B95] transition-colors">
                              <span className="text-4xl mb-4 opacity-50 group-hover:opacity-100 transition-opacity drop-shadow-sm">➕</span>
                              <span className="font-bold text-lg">Fotoğraf seçmek için tıklayın</span>
                            </div>
                          )}
                        </div>
                        
                        <input
                          type="file"
                          ref={fileInputRef}
                          className="hidden"
                          accept="image/*"
                          onChange={handleImageChange}
                        />

                        <div className="w-full max-w-md flex flex-col gap-4">
                          {previewImage && (
                            <button 
                              onClick={() => fileInputRef.current?.click()}
                              disabled={isLoading}
                              className="w-full bg-[#F8F6FA] hover:bg-[#EBE8F3] text-[#584980] py-4 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 border border-[#E2DEEE]"
                            >
                              <span>Farklı Fotoğraf Seç</span>
                            </button>
                          )}

                          <button 
                            onClick={previewImage ? handleImageSubmit : () => fileInputRef.current?.click()}
                            disabled={isLoading}
                            className={`w-full py-4 rounded-xl font-bold transition-all duration-300 text-lg flex items-center justify-center ${previewImage ? 'bg-gradient-to-r from-[#6B5B95] to-[#584980] hover:from-[#584980] hover:to-[#4a3d6e] text-white shadow-[0_8px_20px_-6px_rgba(107,91,149,0.5)]' : 'bg-[#EBE8F3] text-[#584980] hover:bg-[#E2DEEE]'}`}
                          >
                            {isLoading ? (
                              <div className="flex items-center space-x-2">
                                <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                                <span>Ruhlarla İletişim Kuruluyor...</span>
                              </div>
                            ) : previewImage ? "Kahine Gönder" : "Fotoğraf Yükle"}
                          </button>
                        </div>
                     </>
                   )}

                   {selectedMethod === 'text' && (
                     <>
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#F7E7B4] to-[#E9D596] text-[#B89C33] flex items-center justify-center text-4xl mb-8 shadow-inner ring-8 ring-white">
                          ✍️
                        </div>
                        <h3 className="text-3xl font-bold mb-4 text-[#1F1E24]">Gördüklerini Tasvir Et</h3>
                        <p className="text-[#747182] mb-10 text-md leading-relaxed mx-auto max-w-md font-medium">
                          Belki bir kuş, bir yüzük ya da uzakta bir dağ? Gördüğün detayları kendi kelimelerinle dök.
                        </p>
                        
                        <div className="w-full max-w-xl mx-auto relative group">
                          <div className="absolute inset-0 bg-gradient-to-r from-[#B89C33] to-[#F7E7B4] rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                          <textarea
                            value={promptText}
                            onChange={(e) => setPromptText(e.target.value)}
                            placeholder="Zihninde şekillenen imgeleri dürüstçe buraya yaz..."
                            className="relative w-full bg-white/90 backdrop-blur-sm border-2 border-transparent focus:border-[#B89C33]/30 rounded-3xl p-8 text-lg text-[#2C2A3D] focus:outline-none mb-8 resize-none h-48 shadow-lg transition-all"
                          ></textarea>
                        </div>
                        
                        <button 
                          onClick={handleTextSubmit}
                          disabled={isLoading}
                          className="w-full max-w-sm mx-auto bg-gradient-to-r from-[#6B5B95] to-[#584980] hover:from-[#584980] hover:to-[#4a3d6e] text-white py-4 text-lg rounded-2xl font-bold transition-all shadow-[0_8px_20px_-6px_rgba(107,91,149,0.5)] hover:-translate-y-1"
                        >
                          {isLoading ? (
                            <div className="flex items-center justify-center space-x-2">
                              <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                              <span>Simgeler Yorumlanıyor...</span>
                            </div>
                          ) : "Kahine Gönder"}
                        </button>
                     </>
                   )}
                </div>
            </div>
          )}

          {/* İÇERİK 4: Fal Sonucu */}
          {activeStep === 4 && (
            <div className="animate-fade-in bg-white/95 backdrop-blur-xl p-10 md:p-16 rounded-[4rem] shadow-[0_20px_80px_-20px_rgba(0,0,0,0.1)] border border-white text-center relative overflow-hidden mx-auto max-w-4xl">
               <div className="absolute inset-0 bg-gradient-to-br from-[#FDFCFD] via-transparent to-[#F8F6FA] pointer-events-none"></div>
               
               <div className="absolute top-0 right-0 w-80 h-80 bg-[#F7E7B4] rounded-full blur-[100px] opacity-30 -mr-20 -mt-20 pointer-events-none mix-blend-multiply"></div>
               <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#6B5B95] rounded-full blur-[100px] opacity-20 -ml-20 -mb-20 pointer-events-none mix-blend-multiply"></div>
               
               {isLoading ? (
                 <div className="relative z-10 flex flex-col items-center justify-center py-24">
                    <div className="relative w-24 h-24 mb-10">
                      <div className="absolute inset-0 border-4 border-[#EBE8F3] rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-[#6B5B95] border-t-transparent rounded-full animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center text-3xl animate-pulse">🔮</div>
                    </div>
                    <h3 className="text-3xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#6B5B95] to-[#584980]">Kahininiz Sembolleri Okuyor...</h3>
                    <p className="text-[#747182] mt-4 font-medium text-lg">Bu mistik süreç birkaç saniye sürebilir, enerjiniz yorumlanıyor.</p>
                 </div>
               ) : fortune ? (
                 <div className="relative z-10 flex flex-col items-center">
                     <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#EBE8F3] to-[#D5CFE1] flex items-center justify-center mb-10 shadow-inner ring-8 ring-white">
                         <span className="text-4xl drop-shadow-sm">✨</span>
                     </div>
                     <h3 className="text-4xl md:text-5xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#6B5B95] to-[#B89C33] mb-12">Kahininizin Yorumu</h3>
                     
                     <div className="relative w-full max-w-3xl mx-auto">
                        <div className="absolute -left-4 top-0 text-6xl text-[#EBE8F3] opacity-50 font-serif">"</div>
                        <div className="space-y-6 text-[#2C2A3D] text-lg md:text-xl leading-relaxed text-left font-medium relative z-10 pt-4 px-4 md:px-8">
                          {fortune.split("\n").map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                          ))}
                        </div>
                        <div className="absolute -right-4 bottom-0 text-6xl text-[#EBE8F3] opacity-50 font-serif">"</div>
                     </div>
                     
                     <div className="mt-20 flex justify-center w-full">
                        <button 
                          onClick={() => {
                            setFortune(null);
                            setPreviewImage(null);
                            setImageFile(null);
                            setPromptText("");
                            setSelectedMethod(null);
                            setActiveStep(1);
                          }}
                          className="px-10 py-5 bg-white border border-gray-100 text-[#584980] hover:text-[#1F1E24] hover:bg-gray-50 focus:ring-4 focus:ring-[#EBE8F3] font-bold text-lg rounded-2xl transition-all shadow-sm hover:shadow-md hover:-translate-y-1 flex items-center gap-3"
                        >
                          <span className="text-2xl">🍃</span>
                          Yeni Bir Niyet Tut
                        </button>
                     </div>
                 </div>
               ) : null}
            </div>
          )}

        </div>
      </main>
      
      {/* Footer */}
      <footer className="container mx-auto px-6 max-w-6xl mt-32 border-t border-gray-100/60 pt-10 pb-10 flex flex-col md:flex-row justify-between items-center text-xs text-[#747182] font-bold tracking-widest uppercase relative z-10">
        <div className="mb-6 md:mb-0 text-[#6B5B95] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#6B5B95]"></span>
          Falcim
        </div>
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          <span className="cursor-pointer hover:text-[#2C2A3D] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#2C2A3D] hover:after:w-full after:transition-all after:duration-300">Privacy</span>
          <span className="cursor-pointer hover:text-[#2C2A3D] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#2C2A3D] hover:after:w-full after:transition-all after:duration-300">Terms</span>
          <span className="cursor-pointer hover:text-[#2C2A3D] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#2C2A3D] hover:after:w-full after:transition-all after:duration-300">Ritual Guide</span>
          <span className="cursor-pointer hover:text-[#2C2A3D] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#2C2A3D] hover:after:w-full after:transition-all after:duration-300">Support</span>
        </div>
        <div className="mt-8 md:mt-0 text-[10px] tracking-widest opacity-60">© 2026 FALCIM.</div>
      </footer>
    </div>
  );
};

export default Home;
