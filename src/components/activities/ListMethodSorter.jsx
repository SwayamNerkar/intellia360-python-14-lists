import React, { useState } from 'react';
import { METHOD_SORTER_ROUNDS } from '../../data/pythonData.js';
import { TYPE_META } from '../CodeBox.jsx';

const POD_TYPES = ['add', 'remove', 'order', 'access'];

export function ListMethodSorter({ onCheer, onEncourage, onHintToggle }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [sortedMap, setSortedMap] = useState({});
  const [solvedRounds, setSolvedRounds] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const round = METHOD_SORTER_ROUNDS[roundIdx];
  const remaining = round.items.filter(item => !sortedMap[item.id]);
  const allDone = remaining.length === 0;

  const tryDrop = (podType, itemId) => {
    const id = itemId || dragId || selectedId;
    if (!id) return;
    const item = round.items.find(x => x.id === id);
    if (!item || sortedMap[id]) return;

    setSelectedId(null);
    setDragId(null);

    if (item.type === podType) {
      const next = { ...sortedMap, [id]: podType };
      setSortedMap(next);
      setFeedback({ ok: true, text: `✅ ${item.display} -> ${TYPE_META[podType].fullName}! ${item.reason}` });
      if (Object.keys(next).length === round.items.length) {
        setSolvedRounds(prev => ({ ...prev, [round.id]: true }));
        onCheer?.(`Woohoo! All ${round.items.length} list tools sorted!`);
      } else {
        onCheer?.('Sorted!');
      }
    } else {
      setFeedback({
        ok: false,
        text: `Oops! ${item.display} is NOT ${TYPE_META[podType].fullName}. Hint: ${round.hint}`
      });
      onEncourage?.('Check what that list tool does and try another pod!');
    }
  };

  const switchRound = (idx) => {
    setRoundIdx(idx);
    setSortedMap({});
    setSelectedId(null);
    setDragId(null);
    setFeedback(null);
    setShowHint(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <div>
          <span className="text-xs font-black uppercase text-cyan-300">{round.level}</span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">{round.title}</h4>
        </div>
        <div className="flex items-center gap-1.5">
          {METHOD_SORTER_ROUNDS.map((r, i) => (
            <button
              key={r.id}
              onClick={() => switchRound(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === roundIdx
                  ? 'bg-amber-400 text-slate-950'
                  : solvedRounds[r.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              R{i + 1}{solvedRounds[r.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Unsorted Cards Tray */}
      <div className="bg-[#120729] border border-purple-400/30 rounded-2xl p-3 flex flex-col items-center gap-2">
        <span className="text-xs font-extrabold text-slate-300 text-center">
          {remaining.length > 0
            ? `Drag or tap each list tool card (${remaining.length} left), then drop it in the right pod:`
            : '🎉 Every list tool sorted into its exact Lab Pod!'}
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2 min-h-[44px]">
          {remaining.map(item => {
            const active = selectedId === item.id;
            return (
              <button
                key={item.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', item.id);
                  setDragId(item.id);
                }}
                onDragEnd={() => setDragId(null)}
                onClick={() => setSelectedId(active ? null : item.id)}
                className={`font-mono font-extrabold text-sm sm:text-base px-3.5 py-2 rounded-xl border-2 cursor-grab active:cursor-grabbing transition min-h-[42px] ${
                  active
                    ? 'bg-amber-400 text-slate-950 border-white scale-105 shadow-[0_0_16px_rgba(250,204,21,0.7)]'
                    : 'bg-[#1c1042] text-white border-purple-400/50 hover:border-cyan-300 hover:scale-105'
                }`}
              >
                {item.display}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Category Drop Pods */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {POD_TYPES.map(podType => {
          const meta = TYPE_META[podType];
          const itemsInPod = round.items.filter(x => sortedMap[x.id] === podType);
          const ready = Boolean(selectedId || dragId);

          return (
            <div
              key={podType}
              onDragOver={e => e.preventDefault()}
              onDrop={e => {
                e.preventDefault();
                const dt = e.dataTransfer?.getData('text/plain');
                tryDrop(podType, dt || dragId);
              }}
              onClick={() => selectedId && tryDrop(podType, selectedId)}
              className={`rounded-2xl border-2 p-3 flex flex-col items-center text-center min-h-[145px] transition-all ${
                ready
                  ? `bg-[#1b1145] border-dashed border-cyan-300 cursor-pointer hover:scale-[1.02]`
                  : `bg-[#100826] ${meta.badgeClass}`
              }`}
            >
              <span className="text-2xl mb-1">{meta.icon}</span>
              <span className={`font-display font-bold text-sm sm:text-base ${meta.colorClass}`}>
                {meta.fullName}
              </span>
              <span className="text-[11px] font-bold text-slate-300 mb-2">{meta.shortDesc}</span>

              <div className="flex flex-wrap justify-center gap-1.5 mt-auto">
                {itemsInPod.map(card => (
                  <span
                    key={card.id}
                    className="font-mono font-bold text-xs px-2 py-1 rounded-lg bg-[#090418] border border-white/25 text-white animate-pop-in"
                  >
                    {card.display}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHint(h => {
              const next = !h;
              onHintToggle?.(next);
              return next;
            })}
            className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-bold text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer transition min-h-[40px]"
          >
            💡 {showHint ? 'Hide Hint' : 'Hint'}
          </button>

          {Object.keys(sortedMap).length > 0 && (
            <button
              onClick={() => {
                setSortedMap({});
                setFeedback(null);
              }}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-slate-200 font-display font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl cursor-pointer transition min-h-[40px]"
            >
              🔄 Reset
            </button>
          )}
        </div>

        {allDone && roundIdx < METHOD_SORTER_ROUNDS.length - 1 && (
          <button
            onClick={() => switchRound(roundIdx + 1)}
            className="btn-gold text-xs sm:text-sm px-5 py-2"
          >
            Next Round →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {round.hint}
        </div>
      )}

      {feedback && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            feedback.ok
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  );
}
