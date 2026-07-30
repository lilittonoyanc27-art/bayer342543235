import React from 'react';
import { Volume2, VolumeX, Swords, MessageSquareText, Sparkles, BookOpen } from 'lucide-react';
import { soundManager } from './audio';

interface HeaderProps {
  activeTab: 'duel' | 'dialogue' | 'trainer' | 'grammar';
  setActiveTab: (tab: 'duel' | 'dialogue' | 'trainer' | 'grammar') => void;
  gorScore: number;
  gayaneScore: number;
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  gorScore,
  gayaneScore,
  soundEnabled,
  setSoundEnabled,
}) => {
  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundManager.enabled = next;
    if (next) soundManager.playClick();
  };

  const handleTabClick = (tab: 'duel' | 'dialogue' | 'trainer' | 'grammar') => {
    soundManager.playClick();
    setActiveTab(tab);
  };

  return (
    <header className="bg-indigo-600 text-white sticky top-0 z-50 shadow-xl border-b-4 border-indigo-800">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Title & Flags */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-lg shadow-md border-2 border-indigo-300">
              🇦🇲
            </div>
            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-lg shadow-md border-2 border-indigo-300">
              🇪🇸
            </div>
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              ԳՈՌ & ԳԱՅԱՆԵ <span className="text-yellow-400 italic font-extrabold">DUEL</span>
            </h1>
            <p className="text-xs text-indigo-200 font-medium">
              Հայերեն ↔ Español | Presente & Pasado
            </p>
          </div>
        </div>

        {/* Live Scores Badges */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 bg-blue-500 text-white px-3.5 py-1.5 rounded-2xl border-2 border-white border-b-4 border-blue-700 shadow-md font-bold text-xs">
            <span className="text-base">🦁</span>
            <span>Գոռ:</span>
            <span className="text-sm font-black text-yellow-300">{gorScore}</span>
          </div>

          <span className="text-yellow-300 font-black text-xs uppercase tracking-wider">VS</span>

          <div className="flex items-center gap-2 bg-pink-500 text-white px-3.5 py-1.5 rounded-2xl border-2 border-white border-b-4 border-pink-700 shadow-md font-bold text-xs">
            <span className="text-base">🌸</span>
            <span>Գայանե:</span>
            <span className="text-sm font-black text-yellow-300">{gayaneScore}</span>
          </div>
        </div>

        {/* Sound Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleSound}
            className={`p-2.5 rounded-2xl font-bold transition-all border-b-4 active:border-b-0 active:translate-y-1 shadow-md ${
              soundEnabled
                ? 'bg-yellow-400 text-indigo-950 border-yellow-600 hover:bg-yellow-300'
                : 'bg-indigo-700 text-indigo-200 border-indigo-900 hover:text-white'
            }`}
            title={soundEnabled ? 'Звук включен' : 'Звук выключен'}
            aria-label="Toggle sound"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Navigation Tabs (3D Pill buttons) */}
      <div className="max-w-6xl mx-auto px-4 flex gap-2 overflow-x-auto no-scrollbar pb-3 pt-1">
        <button
          onClick={() => handleTabClick('duel')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-black text-xs uppercase tracking-wide border-b-4 transition-all whitespace-nowrap active:border-b-0 active:translate-y-1 ${
            activeTab === 'duel'
              ? 'bg-yellow-400 text-indigo-950 border-yellow-600 shadow-lg'
              : 'bg-indigo-500/90 text-white border-indigo-700 hover:bg-indigo-500'
          }`}
        >
          <Swords className="w-4 h-4" />
          <span>⚔️ Дуэль "Кто больше!"</span>
        </button>

        <button
          onClick={() => handleTabClick('dialogue')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-black text-xs uppercase tracking-wide border-b-4 transition-all whitespace-nowrap active:border-b-0 active:translate-y-1 ${
            activeTab === 'dialogue'
              ? 'bg-yellow-400 text-indigo-950 border-yellow-600 shadow-lg'
              : 'bg-indigo-500/90 text-white border-indigo-700 hover:bg-indigo-500'
          }`}
        >
          <MessageSquareText className="w-4 h-4" />
          <span>💬 Живой Диалог</span>
        </button>

        <button
          onClick={() => handleTabClick('trainer')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-black text-xs uppercase tracking-wide border-b-4 transition-all whitespace-nowrap active:border-b-0 active:translate-y-1 ${
            activeTab === 'trainer'
              ? 'bg-yellow-400 text-indigo-950 border-yellow-600 shadow-lg'
              : 'bg-indigo-500/90 text-white border-indigo-700 hover:bg-indigo-500'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>✨ Тренажер Глаголов</span>
        </button>

        <button
          onClick={() => handleTabClick('grammar')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-black text-xs uppercase tracking-wide border-b-4 transition-all whitespace-nowrap active:border-b-0 active:translate-y-1 ${
            activeTab === 'grammar'
              ? 'bg-yellow-400 text-indigo-950 border-yellow-600 shadow-lg'
              : 'bg-indigo-500/90 text-white border-indigo-700 hover:bg-indigo-500'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>📖 Грамматика</span>
        </button>
      </div>
    </header>
  );
};
