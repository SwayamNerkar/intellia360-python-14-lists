import React, { useState } from 'react';
import { CodeBox } from '../CodeBox.jsx';

export function LiveLineupBuilder({ onCheer, onEncourage, onHintToggle }) {
  const [lineup, setLineup] = useState(['Nova', 'Pixel', 'Byte']);
  const [newItem, setNewItem] = useState('Dash');
  const [insertIdx, setInsertIdx] = useState(0);
  const [lastCmd, setLastCmd] = useState('lineup = ["Nova", "Pixel", "Byte"]');
  const [missionIdx, setMissionIdx] = useState(0);
  const [solvedMissions, setSolvedMissions] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const missions = [
    {
      title: 'Mission 1: Grow & Put First!',
      goal: 'Make the lineup have at least 4 bots, with "Byte" at index 0!',
      hint: 'Use .append() to grow the lineup, or .insert(0, "Byte") after removing/popping!',
      check: (arr) => arr.length >= 4 && arr[0] === 'Byte',
      successMsg: '🚀 Awesome! len(lineup) >= 4 and lineup[0] == "Byte"!'
    },
    {
      title: 'Mission 2: Alphabetical Lineup!',
      goal: 'Sort the lineup A-to-Z with at least 3 bots!',
      hint: 'Click the .sort() button to arrange all strings alphabetically!',
      check: (arr) => {
        if (arr.length < 3) return false;
        const sorted = [...arr].sort();
        return arr.every((v, i) => v === sorted[i]);
      },
      successMsg: '📊 Clean! Your list is sorted in alphabetical order!'
    },
    {
      title: 'Mission 3: Trim to 2!',
      goal: 'Use .pop() or .remove() so len(lineup) is exactly 2!',
      hint: 'Click .pop() until only 2 items remain in the lineup.',
      check: (arr) => arr.length === 2,
      successMsg: '✂️ Nailed it! len(lineup) is now exactly 2!'
    }
  ];

  const mission = missions[missionIdx];
  const cleanName = newItem.replace(/["\\]/g, '').trim() || 'Zed';

  const applyAction = (nextArr, cmdText) => {
    setLineup(nextArr);
    setLastCmd(cmdText);
    if (mission.check(nextArr)) {
      setSolvedMissions(prev => ({ ...prev, [missionIdx]: true }));
      setFeedback({ ok: true, text: mission.successMsg });
      onCheer?.('Mission accomplished in Byte’s Lineup Lab!');
    } else {
      setFeedback(null);
    }
  };

  const handleAppend = () => {
    if (lineup.length >= 7) {
      setFeedback({ ok: false, text: 'Lineup bay is full (max 7)! Try .pop() first.' });
      onEncourage?.('Try popping an item before adding more!');
      return;
    }
    applyAction([...lineup, cleanName], `lineup.append("${cleanName}")`);
  };

  const handleInsert = () => {
    if (lineup.length >= 7) {
      setFeedback({ ok: false, text: 'Lineup bay is full (max 7)! Try .pop() first.' });
      return;
    }
    const idx = Math.max(0, Math.min(Number(insertIdx) || 0, lineup.length));
    const next = [...lineup];
    next.splice(idx, 0, cleanName);
    applyAction(next, `lineup.insert(${idx}, "${cleanName}")`);
  };

  const handlePop = () => {
    if (lineup.length === 0) {
      setFeedback({ ok: false, text: '❌ IndexError: cannot pop from an empty list!' });
      onEncourage?.('Add an item first before popping!');
      return;
    }
    const popped = lineup[lineup.length - 1];
    applyAction(lineup.slice(0, -1), `lineup.pop()  # removed "${popped}"`);
  };

  const handleSort = () => {
    applyAction([...lineup].sort(), 'lineup.sort()');
  };

  const handleReverse = () => {
    applyAction([...lineup].reverse(), 'lineup.reverse()');
  };

  const handleReset = () => {
    applyAction(['Nova', 'Pixel', 'Byte'], 'lineup = ["Nova", "Pixel", "Byte"]');
  };

  const codeLines = [
    `lineup = [${lineup.map(x => `"${x}"`).join(', ')}]`,
    lastCmd,
    `print(len(lineup), lineup)`
  ];

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Mission Bar */}
      <div className="bg-[#14082c] border border-cyan-400/35 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-black text-amber-300 uppercase">{mission.title}</span>
          <p className="text-xs sm:text-sm font-extrabold text-slate-100">{mission.goal}</p>
        </div>
        <div className="flex items-center gap-1.5">
          {missions.map((m, i) => (
            <button
              key={m.title}
              onClick={() => {
                setMissionIdx(i);
                setFeedback(null);
                setShowHint(false);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === missionIdx
                  ? 'bg-cyan-400 text-slate-950'
                  : solvedMissions[i]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              M{i + 1}{solvedMissions[i] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Live Visual Lineup Seats */}
      <div className="bg-[#0e0624] border-2 border-purple-400/35 rounded-2xl p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-mono text-slate-300">
          <span>🤖 Live Lineup Seats (len = {lineup.length})</span>
          <span className="text-cyan-300">Click any seat to remove it!</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 min-h-[68px]">
          {lineup.length === 0 ? (
            <span className="text-slate-400 font-mono text-sm italic">[] — Empty list! Add a bot below.</span>
          ) : (
            lineup.map((bot, idx) => (
              <button
                key={`${bot}-${idx}`}
                onClick={() => {
                  const next = lineup.filter((_, i) => i !== idx);
                  applyAction(next, `lineup.pop(${idx})  # removed "${bot}"`);
                }}
                title="Click to pop this seat"
                className="bg-[#1b1042] hover:bg-rose-950/70 border-2 border-cyan-400/50 hover:border-rose-400 rounded-xl px-3 py-2 flex flex-col items-center transition cursor-pointer group"
              >
                <span className="font-mono text-[10px] font-bold text-amber-300">[{idx}] / [{idx - lineup.length}]</span>
                <span className="font-mono font-extrabold text-sm text-white group-hover:line-through">&quot;{bot}&quot;</span>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#120829] border border-purple-400/30 rounded-2xl p-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            maxLength={10}
            value={newItem}
            onChange={e => setNewItem(e.target.value)}
            placeholder="Bot name"
            className="flex-1 bg-[#090418] border border-amber-400/50 rounded-xl px-3 py-2 text-white font-mono text-sm font-bold outline-none"
          />
          <button
            onClick={handleAppend}
            className="bg-emerald-500/25 hover:bg-emerald-500/40 border border-emerald-400/60 text-emerald-200 font-mono font-bold text-xs sm:text-sm px-3 py-2 rounded-xl cursor-pointer"
          >
            .append()
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-slate-300">idx:</span>
          <input
            type="number"
            min="0"
            max={lineup.length}
            value={insertIdx}
            onChange={e => setInsertIdx(e.target.value)}
            className="w-14 bg-[#090418] border border-cyan-400/50 rounded-xl px-2 py-2 text-white font-mono text-sm font-bold text-center outline-none"
          />
          <button
            onClick={handleInsert}
            className="flex-1 bg-cyan-500/25 hover:bg-cyan-500/40 border border-cyan-400/60 text-cyan-200 font-mono font-bold text-xs sm:text-sm px-3 py-2 rounded-xl cursor-pointer"
          >
            .insert(i, x)
          </button>
        </div>

        <div className="sm:col-span-2 flex flex-wrap items-center gap-2">
          <button onClick={handlePop} className="bg-rose-500/25 hover:bg-rose-500/40 border border-rose-400/60 text-rose-200 font-mono font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl cursor-pointer">
            .pop()
          </button>
          <button onClick={handleSort} className="bg-purple-500/25 hover:bg-purple-500/40 border border-purple-400/60 text-purple-200 font-mono font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl cursor-pointer">
            .sort()
          </button>
          <button onClick={handleReverse} className="bg-indigo-500/25 hover:bg-indigo-500/40 border border-indigo-400/60 text-indigo-200 font-mono font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl cursor-pointer">
            .reverse()
          </button>
          <button onClick={handleReset} className="bg-white/10 hover:bg-white/20 border border-white/20 text-slate-200 font-display font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl cursor-pointer ml-auto">
            🔄 Reset
          </button>
        </div>
      </div>

      <CodeBox
        lines={codeLines}
        output={`${lineup.length} [${lineup.map(x => `'${x}'`).join(', ')}]`}
        title="live_lineup.py"
        compact
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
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

        {solvedMissions[missionIdx] && missionIdx < missions.length - 1 && (
          <button
            onClick={() => {
              setMissionIdx(i => i + 1);
              setFeedback(null);
              setShowHint(false);
            }}
            className="btn-gold text-xs sm:text-sm px-5 py-2"
          >
            Next Mission →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {mission.hint}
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
