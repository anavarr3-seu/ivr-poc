"use client";
import { useState } from "react";

export default function IVR() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Do you have mold? Press 0 for No, 1 for Yes.", keys: [0, 1] },
    { q: "Is it residential or commercial? Press 1 for Residential, 2 for Commercial.", keys: [1, 2] },
    { q: "Distance from 78704? 0-10mi (5), 11-20mi (4), 21-30mi (3), 31-40mi (2), 41+mi (1).", keys: [1, 2, 3, 4, 5] },
  ];

  const handleInput = (value: number) => {
    setScore(prev => prev + value);
    setStep(prev => prev + 1);
  };

  // Your Logic: 4 or higher gets a person. 3 or lower gets the Google Sheet.
  const threshold = 4;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 font-sans text-slate-900">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md text-center border border-gray-200">
        <div className="mb-6">
          <h1 className="text-2xl font-black uppercase tracking-tight text-blue-600">Lead Qualifier</h1>
          <div className="h-1 w-20 bg-blue-600 mx-auto mt-2 rounded-full"></div>
        </div>

        {step < questions.length ? (
          <div className="space-y-8">
            <div className="min-h-[80px] flex items-center justify-center">
              <p className="text-xl font-semibold leading-snug">"{questions[step].q}"</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              {questions[step].keys.map(num => (
                <button 
                  key={num} 
                  onClick={() => handleInput(num)}
                  className="bg-slate-900 text-white w-14 h-14 rounded-2xl hover:bg-blue-500 active:scale-95 transition-all font-bold text-xl shadow-lg"
                >
                  {num}
                </button>
              ))}
            </div>
            
            <div className="text-xs text-slate-400 font-mono">
              Current Step: {step + 1} / 3
            </div>
          </div>
        ) : (
          <div className="animate-in zoom-in duration-300">
            <div className="mb-6">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Final Lead Score</span>
              <div className="text-6xl font-black text-slate-900 mt-1">{score}</div>
            </div>
            
            {score >= threshold ? (
              <div className="space-y-4">
                <div className="p-6 bg-green-50 border-2 border-green-200 rounded-2xl">
                  <p className="font-black text-green-700 text-lg">HIGH VALUE LEAD</p>
                  <p className="text-green-600 mt-2">Action: **Connecting to a Live Representative...**</p>
                </div>
                <p className="text-sm text-slate-500 italic">"Thank you for waiting, an expert will be with you shortly."</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-6 bg-blue-50 border-2 border-blue-200 rounded-2xl">
                  <p className="font-black text-blue-700 text-lg">STANDARD INQUIRY</p>
                  <p className="text-blue-600 mt-2">Action: **Sending Google Sheet via SMS...**</p>
                </div>
                <p className="text-sm text-slate-500 italic">"Please check your phone for a link to our detailed intake form."</p>
              </div>
            )}

            <button 
              onClick={() => {setStep(0); setScore(0);}} 
              className="mt-10 text-slate-400 hover:text-blue-600 text-sm font-bold uppercase tracking-tighter transition"
            >
              Try Different Scenario
            </button>
          </div>
        )}
      </div>
    </div>
  );
}