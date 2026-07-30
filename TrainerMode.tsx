import React, { useState } from 'react';
import { Sparkles, Search, Volume2, BookOpen, ChevronRight, Check, ArrowRightLeft } from 'lucide-react';
import { VERB_CONJUGATIONS } from './data';
import { VerbConjugation } from './types';
import { soundManager, speakText } from './audio';

export const TrainerMode: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVerb, setSelectedVerb] = useState<VerbConjugation>(VERB_CONJUGATIONS[0]);
  const [activeTab, setActiveTab] = useState<'tables' | 'flashcards'>('tables');

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [flashcardTense, setFlashcardTense] = useState<'present' | 'past'>('present');

  const filteredVerbs = VERB_CONJUGATIONS.filter(
    (v) =>
      v.verbSpanish.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.verbArmenian.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentFlashcardVerb = VERB_CONJUGATIONS[cardIndex];

  const handleNextCard = () => {
    soundManager.playClick();
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % VERB_CONJUGATIONS.length);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
      {/* Modes Toggle Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border-b-[8px] border-slate-200 p-6 rounded-[32px] shadow-2xl">
        <div>
          <h2 className="text-3xl font-black text-slate-900 flex items-center gap-2 tracking-tight">
            <Sparkles className="w-7 h-7 text-indigo-600 fill-indigo-500" />
            <span>Բայերի վարժասարք</span>
          </h2>
          <p className="text-sm font-medium text-slate-600 mt-1">
            Խոնարհման համեմատություն Presente և Pasado ժամանակներում
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => {
              soundManager.playClick();
              setActiveTab('tables');
            }}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider border-b-4 transition-all active:border-b-0 active:translate-y-1 ${
              activeTab === 'tables'
                ? 'bg-yellow-400 text-indigo-950 border-yellow-600 shadow-md'
                : 'bg-indigo-50 border-indigo-200 text-indigo-900 hover:bg-indigo-100'
            }`}
          >
            Խոնարհման աղյուսակներ
          </button>
          <button
            onClick={() => {
              soundManager.playClick();
              setActiveTab('flashcards');
            }}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider border-b-4 transition-all active:border-b-0 active:translate-y-1 ${
              activeTab === 'flashcards'
                ? 'bg-yellow-400 text-indigo-950 border-yellow-600 shadow-md'
                : 'bg-indigo-50 border-indigo-200 text-indigo-900 hover:bg-indigo-100'
            }`}
          >
            Ֆլեշ Քարտեր 🃏
          </button>
        </div>
      </div>

      {activeTab === 'tables' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Verb List Side Bar */}
          <div className="bg-white border-b-[8px] border-slate-200 rounded-[32px] p-5 space-y-4 shadow-xl">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Բայի որոնում..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border-2 border-indigo-100 rounded-2xl pl-11 pr-4 py-2.5 text-sm font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-400"
              />
            </div>

            <div className="space-y-2 max-h-[500px] overflow-y-auto no-scrollbar pr-1">
              {filteredVerbs.map((v) => (
                <button
                  key={v.verbSpanish}
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedVerb(v);
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between font-bold ${
                    selectedVerb.verbSpanish === v.verbSpanish
                      ? 'bg-indigo-600 border-indigo-700 text-white shadow-md'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-300'
                  }`}
                >
                  <div>
                    <div className="font-black text-sm flex items-center gap-2">
                      <span>{v.verbSpanish}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                        selectedVerb.verbSpanish === v.verbSpanish ? 'bg-indigo-800 text-yellow-300' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {v.type}
                      </span>
                    </div>
                    <div className={`text-xs ${selectedVerb.verbSpanish === v.verbSpanish ? 'text-yellow-300' : 'text-indigo-600'}`}>
                      {v.verbArmenian}
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${selectedVerb.verbSpanish === v.verbSpanish ? 'text-white' : 'text-slate-400'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Detailed Conjugation View */}
          <div className="md:col-span-2 bg-white border-b-[8px] border-slate-200 rounded-[32px] p-6 md:p-8 space-y-6 shadow-xl">
            {/* Header of selected verb */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl font-black text-slate-900">{selectedVerb.verbSpanish}</h3>
                  <button
                    onClick={() => speakText(selectedVerb.verbSpanish, 'es')}
                    className="p-2.5 rounded-2xl bg-amber-100 text-amber-900 hover:bg-amber-200 border-2 border-amber-300 transition shadow-sm font-bold flex items-center gap-1.5 text-xs"
                    title="Արտասանություն"
                  >
                    <Volume2 className="w-5 h-5 text-amber-700" />
                    <span>🔊</span>
                  </button>
                </div>
                <div className="text-lg text-indigo-700 font-bold">🇦🇲 {selectedVerb.verbArmenian}</div>
              </div>

              <div className="px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-black uppercase tracking-wider">
                Տիպ: {selectedVerb.type}
              </div>
            </div>

            {/* Conjugation Tables comparison */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Present Tense Table */}
              <div className="bg-amber-50/70 border-4 border-amber-300 rounded-3xl p-5 space-y-3 shadow-sm">
                <div className="flex items-center justify-between pb-2 border-b-2 border-amber-200">
                  <span className="font-black text-amber-950 text-sm">☀️ Presente (Ներկա ժամանակ)</span>
                  <span className="text-[10px] text-amber-700 font-bold uppercase tracking-wide">ներկա</span>
                </div>

                <div className="space-y-2 text-sm font-bold">
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-amber-200 shadow-sm">
                    <span className="text-slate-500">Yo (Ես):</span>
                    <span className="text-amber-900 font-black">{selectedVerb.present.yo}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-amber-200 shadow-sm">
                    <span className="text-slate-500">Tú (Դու):</span>
                    <span className="text-amber-900 font-black">{selectedVerb.present.tu}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-amber-200 shadow-sm">
                    <span className="text-slate-500">Él/Ella (Նա):</span>
                    <span className="text-amber-900 font-black">{selectedVerb.present.el}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-amber-200 shadow-sm">
                    <span className="text-slate-500">Nosotros (Մենք):</span>
                    <span className="text-amber-900 font-black">{selectedVerb.present.nosotros}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-amber-200 shadow-sm">
                    <span className="text-slate-500">Vosotros (Դուք):</span>
                    <span className="text-amber-900 font-black">{selectedVerb.present.vosotros}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-amber-200 shadow-sm">
                    <span className="text-slate-500">Ellos (Նրանք):</span>
                    <span className="text-amber-900 font-black">{selectedVerb.present.ellos}</span>
                  </div>
                </div>
              </div>

              {/* Past Tense Table */}
              <div className="bg-emerald-50/70 border-4 border-emerald-300 rounded-3xl p-5 space-y-3 shadow-sm">
                <div className="flex items-center justify-between pb-2 border-b-2 border-emerald-200">
                  <span className="font-black text-emerald-950 text-sm">🌙 Pasado (Անցյալ ժամանակ)</span>
                  <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wide">անցյալ</span>
                </div>

                <div className="space-y-2 text-sm font-bold">
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-emerald-200 shadow-sm">
                    <span className="text-slate-500">Yo (Ես):</span>
                    <span className="text-emerald-900 font-black">{selectedVerb.past.yo}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-emerald-200 shadow-sm">
                    <span className="text-slate-500">Tú (Դու):</span>
                    <span className="text-emerald-900 font-black">{selectedVerb.past.tu}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-emerald-200 shadow-sm">
                    <span className="text-slate-500">Él/Ella (Նա):</span>
                    <span className="text-emerald-900 font-black">{selectedVerb.past.el}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-emerald-200 shadow-sm">
                    <span className="text-slate-500">Nosotros (Մենք):</span>
                    <span className="text-emerald-900 font-black">{selectedVerb.past.nosotros}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-emerald-200 shadow-sm">
                    <span className="text-slate-500">Vosotros (Դուք):</span>
                    <span className="text-emerald-900 font-black">{selectedVerb.past.vosotros}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-emerald-200 shadow-sm">
                    <span className="text-slate-500">Ellos (Նրանք):</span>
                    <span className="text-emerald-900 font-black">{selectedVerb.past.ellos}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Flashcards Mode */
        <div className="max-w-xl mx-auto space-y-6 text-center">
          <div className="flex justify-center gap-3 mb-4">
            <button
              onClick={() => setFlashcardTense('present')}
              className={`px-5 py-2.5 rounded-2xl text-xs font-black border-b-4 transition-all ${
                flashcardTense === 'present'
                  ? 'bg-amber-400 text-indigo-950 border-amber-600 shadow-md'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              ☀️ Presente (Ներկա)
            </button>
            <button
              onClick={() => setFlashcardTense('past')}
              className={`px-5 py-2.5 rounded-2xl text-xs font-black border-b-4 transition-all ${
                flashcardTense === 'past'
                  ? 'bg-emerald-500 text-white border-emerald-700 shadow-md'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              🌙 Pasado (Անցյալ)
            </button>
          </div>

          <div
            onClick={() => {
              soundManager.playClick();
              setIsFlipped(!isFlipped);
            }}
            className="w-full h-80 bg-white border-b-[8px] border-slate-200 hover:border-yellow-400 rounded-[32px] p-8 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 shadow-2xl relative select-none"
          >
            <span className="text-xs font-black text-indigo-600 uppercase tracking-widest absolute top-5 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
              Սեղմեք շրջելու համար 🔄
            </span>

            {!isFlipped ? (
              <div className="space-y-3">
                <div className="text-4xl md:text-5xl font-black text-slate-900">
                  {currentFlashcardVerb.verbSpanish}
                </div>
                <div className="text-xl text-indigo-700 font-bold">
                  🇦🇲 {currentFlashcardVerb.verbArmenian}
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-left w-full">
                <div className="text-xs font-black text-center text-indigo-600 uppercase tracking-wide mb-2 bg-indigo-50 py-1 rounded-xl">
                  Խոնարհումը {flashcardTense === 'present' ? 'Presente' : 'Pasado'} ժամանակում:
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-sm font-bold">
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-slate-800 flex justify-between">
                    <span className="text-slate-500">Yo:</span>
                    <span className="text-indigo-900 font-black">{currentFlashcardVerb[flashcardTense].yo}</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-slate-800 flex justify-between">
                    <span className="text-slate-500">Tú:</span>
                    <span className="text-indigo-900 font-black">{currentFlashcardVerb[flashcardTense].tu}</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-slate-800 flex justify-between">
                    <span className="text-slate-500">Él/Ella:</span>
                    <span className="text-indigo-900 font-black">{currentFlashcardVerb[flashcardTense].el}</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-slate-800 flex justify-between">
                    <span className="text-slate-500">Nosotros:</span>
                    <span className="text-indigo-900 font-black">{currentFlashcardVerb[flashcardTense].nosotros}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleNextCard}
            className="px-8 py-4 rounded-2xl bg-yellow-400 text-indigo-950 font-black border-b-4 border-yellow-600 hover:bg-yellow-300 shadow-lg text-lg active:border-b-0 active:translate-y-1 transition-all"
          >
            Հաջորդ բայը ➔
          </button>
        </div>
      )}
    </div>
  );
};
