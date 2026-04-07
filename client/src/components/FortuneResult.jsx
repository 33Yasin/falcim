import React from "react";

const FortuneResult = ({ fortune }) => {
  if (!fortune) return null; // Fal yoksa hiçbir şey render etme

  return (
    <div className="w-full bg-slate-950 p-6 md:p-8 rounded-2xl border border-amber-900/50 shadow-2xl relative overflow-hidden animate-fade-in">
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-600/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
      <h3 className="text-2xl text-amber-400 mb-6 border-b border-amber-900/50 pb-4 inline-block">
        Yorumun:
      </h3>
      <div className="space-y-4 text-slate-300 leading-relaxed text-lg">
        {fortune.split("\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
};

export default FortuneResult;
