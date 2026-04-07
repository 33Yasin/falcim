import React, { useState } from "react";
import Navbar from "../components/Navbar";
import FortuneForm from "../components/FortuneForm";
import FortuneResult from "../components/FortuneResult";
import { getFortune } from "../services/api";

const Home = () => {
  const [mood, setMood] = useState("Heyecanlı");
  const [promptText, setPromptText] = useState("");
  const [fortune, setFortune] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFortuneRequest = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setFortune(null);

    try {
      // Artık API mantığı api.js içinde saklı, kodumuz tertemiz!
      const data = await getFortune(mood, promptText);
      setFortune(data.data.fortune_text);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-amber-50 font-sans pb-12">
      <Navbar />

      <main className="container mx-auto px-4 py-8 flex flex-col items-center max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-light mb-2 text-center">
          Geleceğin Sırları Fincanında Saklı...
        </h2>
        <p className="text-slate-400 text-center mb-8">
          Niyetini tut, ruh halini seç ve gerisini yapay zekaya bırak.
        </p>

        {/* Form Bileşeni */}
        <FortuneForm
          mood={mood}
          setMood={setMood}
          promptText={promptText}
          setPromptText={setPromptText}
          onSubmit={handleFortuneRequest}
          isLoading={isLoading}
        />

        {/* Hata Mesajı */}
        {error && (
          <div className="w-full p-4 mb-8 bg-red-900/50 border border-red-500 rounded-xl text-red-200 text-center animate-pulse">
            {error}
          </div>
        )}

        {/* Sonuç Bileşeni */}
        <FortuneResult fortune={fortune} />
      </main>
    </div>
  );
};

export default Home;
