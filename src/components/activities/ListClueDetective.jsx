import React, { useState } from 'react';
import { LIST_DETECTIVE_CASES } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function ListClueDetective({ onCheer, onEncourage, onHintToggle }) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [solvedCases, setSolvedCases] = useState({});
  const [showClue, setShowClue] = useState(false);

  const c = LIST_DETECTIVE_CASES[caseIdx];
  const isCorrect = picked === c.answer;

  const choose = (opt) => {
    setPicked(opt);
    if (opt === c.answer) {
      setSolvedCases(prev => ({ ...prev, [c.id]: true }));
      onCheer?.(`Case solved! The answer is ${c.answer}!`);
    } else {
      onEncourage?.('Not quite! Tap Inspect Clue to check the list seats.');
    }
  };

  const nextCase = () => {
    if (caseIdx < LIST_DETECTIVE_CASES.length - 1) {
      setCaseIdx(i => i + 1);
      setPicked(null);
      setShowClue(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Case Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <div>
          <span className="text-xs font-black uppercase text-amber-300">{c.clueTitle}</span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">{c.question}</h4>
        </div>
        <div className="flex items-center gap-1.5">
          {LIST_DETECTIVE_CASES.map((item, i) => (
            <button
              key={item.id}
              onClick={() => {
                setCaseIdx(i);
                setPicked(null);
                setShowClue(false);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === caseIdx
                  ? 'bg-cyan-400 text-slate-950'
                  : solvedCases[item.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              #{i + 1}{solvedCases[item.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Mystery Code Card */}
      <CodeBox lines={c.code} title={`case_${c.id}.py`} compact />

      {/* 4 Option Buttons */}
      <div className="grid grid-cols-2 gap-2.5">
        {c.options.map(opt => {
          const active = picked === opt;
          let cls = 'bg-[#14082e] border-purple-400/35 text-white hover:border-cyan-300';
          if (active) {
            cls = opt === c.answer
              ? 'bg-emerald-600/85 border-emerald-300 text-white shadow-[0_0_18px_rgba(74,222,128,0.5)]'
              : 'bg-rose-700/85 border-rose-300 text-white animate-shake';
          }
          return (
            <button
              key={opt}
              onClick={() => choose(opt)}
              className={`font-mono font-extrabold text-sm sm:text-base px-4 py-3 rounded-xl border-2 cursor-pointer transition min-h-[48px] ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => setShowClue(v => {
            const next = !v;
            onHintToggle?.(next);
            return next;
          })}
          className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-bold text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer transition min-h-[40px]"
        >
          🔎 {showClue ? 'Hide Clue' : 'Inspect Clue'}
        </button>

        {isCorrect && caseIdx < LIST_DETECTIVE_CASES.length - 1 && (
          <button onClick={nextCase} className="btn-gold text-xs sm:text-sm px-5 py-2">
            Next Case →
          </button>
        )}
      </div>

      {showClue && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          🔎 Detective Clue: {c.clue}
        </div>
      )}

      {picked && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            isCorrect
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {isCorrect ? `🕵️ Case Solved! ${c.explanation}` : `Not ${picked}! Check the Detective Clue and try again.`}
        </div>
      )}
    </div>
  );
}
