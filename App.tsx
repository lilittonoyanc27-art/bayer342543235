import React, { useState } from 'react';
import { Header } from './Header';
import { DuelMode } from './DuelMode';
import { DialogueMode } from './DialogueMode';
import { TrainerMode } from './TrainerMode';
import { GrammarGuide } from './GrammarGuide';

export default function App() {
  const [activeTab, setActiveTab] = useState<'duel' | 'dialogue' | 'trainer' | 'grammar'>('duel');
  const [gorScore, setGorScore] = useState<number>(0);
  const [gayaneScore, setGayaneScore] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-amber-50/80 text-slate-800 flex flex-col font-sans selection:bg-yellow-400 selection:text-indigo-950">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        gorScore={gorScore}
        gayaneScore={gayaneScore}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
      />

      {/* Main Content Area */}
      <main className="flex-1 py-6">
        {activeTab === 'duel' && (
          <DuelMode
            gorScore={gorScore}
            setGorScore={setGorScore}
            gayaneScore={gayaneScore}
            setGayaneScore={setGayaneScore}
          />
        )}

        {activeTab === 'dialogue' && <DialogueMode />}

        {activeTab === 'trainer' && <TrainerMode />}

        {activeTab === 'grammar' && <GrammarGuide />}
      </main>

      {/* Footer */}
      <footer className="border-t border-indigo-100 bg-white py-5 text-center text-xs font-semibold text-slate-500 shadow-inner">
        <p className="flex items-center justify-center gap-2">
          <span>🇦🇲</span>
          <span>Իսպաներեն Գոռ 🦁 & Գայանե 🌸 համար • Presente & Pasado</span>
          <span>🇪🇸</span>
        </p>
      </footer>
    </div>
  );
}
