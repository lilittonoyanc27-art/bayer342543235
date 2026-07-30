import React, { useState } from 'react';
import { MessageSquareText, Volume2, CheckCircle2, XCircle, Sparkles, RefreshCw, Eye, EyeOff, UserCheck } from 'lucide-react';
import { DIALOGUE_SCENARIOS } from './data';
import { DialogueScenario, DialogueLine } from './types';
import { soundManager, speakText } from './audio';

export const DialogueMode: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<DialogueScenario>(DIALOGUE_SCENARIOS[0]);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showTranslations, setShowTranslations] = useState<boolean>(true);
  const [activeRoleplay, setActiveRoleplay] = useState<'both' | 'gor' | 'gayane'>('both');

  const handleScenarioChange = (scenario: DialogueScenario) => {
    soundManager.playClick();
    setSelectedScenario(scenario);
    setUserAnswers({});
  };

  const handleSelectWord = (lineId: string, word: string) => {
    soundManager.playClick();
    setUserAnswers((prev) => ({
      ...prev,
      [lineId]: word,
    }));
  };

  const isLineCorrect = (line: DialogueLine) => {
    if (!line.blankWord) return true;
    return userAnswers[line.id]?.toLowerCase() === line.blankWord.toLowerCase();
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header card */}
      <div className="bg-white border-b-[8px] border-slate-200 rounded-[32px] p-6 md:p-8 space-y-4 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500 text-white text-xs font-black uppercase tracking-widest shadow-sm mb-2">
              <MessageSquareText className="w-4 h-4" />
              <span>Կենդանի Երկխոսություն Գոռի և Գայանեի համար</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Խոսակցական Պրակտիկա 💬</h2>
            <p className="text-slate-600 text-sm font-medium">
              Ընտրեք երկխոսությունները, տեղադրեք ճիշտ բայերը Presente / Pasado ժամանակներում և լսեք արտասանությունը:
            </p>
          </div>

          {/* Scenario Select */}
          <div className="flex flex-wrap gap-2">
            {DIALOGUE_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                onClick={() => handleScenarioChange(sc)}
                className={`px-4 py-2 rounded-2xl text-xs font-black border-b-4 transition-all active:border-b-0 active:translate-y-1 ${
                  selectedScenario.id === sc.id
                    ? 'bg-yellow-400 text-indigo-950 border-yellow-600 shadow-md'
                    : 'bg-indigo-50 border-indigo-200 text-indigo-900 hover:bg-indigo-100'
                }`}
              >
                {sc.title}
              </button>
            ))}
          </div>
        </div>

        {/* Options Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-slate-100 text-xs font-bold">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-500">Դերեր:</span>
            <button
              onClick={() => setActiveRoleplay('both')}
              className={`px-3 py-1.5 rounded-xl border-b-2 font-black transition-all ${
                activeRoleplay === 'both'
                  ? 'bg-indigo-600 text-white border-indigo-800 shadow-sm'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Գոռ 🦁 & Գայանե 🌸
            </button>
            <button
              onClick={() => setActiveRoleplay('gor')}
              className={`px-3 py-1.5 rounded-xl border-b-2 font-black transition-all ${
                activeRoleplay === 'gor'
                  ? 'bg-blue-600 text-white border-blue-800 shadow-sm'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Միայն Գոռ 🦁
            </button>
            <button
              onClick={() => setActiveRoleplay('gayane')}
              className={`px-3 py-1.5 rounded-xl border-b-2 font-black transition-all ${
                activeRoleplay === 'gayane'
                  ? 'bg-pink-600 text-white border-pink-800 shadow-sm'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Միայն Գայանե 🌸
            </button>
          </div>

          <button
            onClick={() => setShowTranslations(!showTranslations)}
            className="flex items-center gap-1.5 text-indigo-900 hover:bg-indigo-100 bg-indigo-50 px-3.5 py-1.5 rounded-xl border border-indigo-200 font-bold"
          >
            {showTranslations ? <EyeOff className="w-4 h-4 text-indigo-600" /> : <Eye className="w-4 h-4 text-indigo-600" />}
            <span>{showTranslations ? 'Թաքցնել հայերեն թարգմանությունը' : 'Ցույց տալ հայերեն թարգմանությունը'}</span>
          </button>
        </div>
      </div>

      {/* Dialogue Content */}
      <div className="space-y-4">
        {selectedScenario.lines.map((line) => {
          const isGor = line.speaker === 'gor';
          
          if (activeRoleplay === 'gor' && !isGor) return null;
          if (activeRoleplay === 'gayane' && isGor) return null;

          const answered = userAnswers[line.id];
          const correct = isLineCorrect(line);

          return (
            <div
              key={line.id}
              className={`p-5 md:p-6 rounded-[28px] border-4 transition-all shadow-lg ${
                isGor
                  ? 'bg-blue-50/80 border-blue-300 ml-0 md:mr-6'
                  : 'bg-pink-50/80 border-pink-300 ml-0 md:ml-6'
              }`}
            >
              {/* Speaker Header */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-9 h-9 rounded-2xl flex items-center justify-center font-black text-sm shadow-sm border-2 border-white ${
                      isGor ? 'bg-blue-500 text-white' : 'bg-pink-500 text-white'
                    }`}
                  >
                    {isGor ? '🦁' : '🌸'}
                  </div>
                  <span className={`font-black text-base ${isGor ? 'text-blue-950' : 'text-pink-950'}`}>
                    {isGor ? 'Գոռ' : 'Գայանե'}
                  </span>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full uppercase font-black border ${
                    line.tense === 'present' ? 'bg-amber-100 text-amber-900 border-amber-300' : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                  }`}>
                    {line.tense === 'present' ? 'Presente' : 'Pasado'}
                  </span>
                </div>

                <button
                  onClick={() => speakText(line.spanishText.replace(/\[|\]/g, ''), 'es')}
                  className="px-3 py-1.5 rounded-xl bg-white text-indigo-900 hover:bg-yellow-300 border-2 border-slate-200 transition flex items-center gap-1.5 text-xs font-bold shadow-sm"
                >
                  <Volume2 className="w-4 h-4 text-indigo-600" />
                  <span>Լսել 🔊</span>
                </button>
              </div>

              {/* Dialogue Spanish Sentence */}
              <div className="text-xl md:text-2xl font-bold text-slate-900 mb-2 leading-relaxed">
                {line.blankWord ? (
                  <div className="space-y-3">
                    <div>
                      {line.spanishText.split(`[${line.blankWord}]`).map((part, i, arr) => (
                        <React.Fragment key={i}>
                          <span>{part}</span>
                          {i < arr.length - 1 && (
                            <span
                              className={`inline-block px-3 py-1 mx-1 rounded-xl border-2 font-black text-lg transition-all shadow-sm ${
                                answered
                                  ? correct
                                    ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                                    : 'bg-rose-100 border-rose-500 text-rose-950 line-through'
                                  : 'bg-yellow-300 border-yellow-500 text-indigo-950 animate-pulse'
                              }`}
                            >
                              {answered || '_____'}
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Options for the blank word */}
                    {line.options && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="text-xs font-black text-slate-500 uppercase tracking-wide mr-1">Ընտրեք բայը:</span>
                        {line.options.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => handleSelectWord(line.id, opt)}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-black border-2 border-b-4 transition-all active:border-b-0 active:translate-y-0.5 ${
                              userAnswers[line.id] === opt
                                ? opt.toLowerCase() === line.blankWord?.toLowerCase()
                                  ? 'bg-emerald-500 text-white border-emerald-700 shadow-md'
                                  : 'bg-rose-500 text-white border-rose-700'
                                : 'bg-white border-slate-300 text-slate-800 hover:border-indigo-400'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <span>{line.spanishText}</span>
                )}
              </div>

              {/* Armenian translation */}
              {showTranslations && (
                <div className="mt-3 pt-3 border-t-2 border-slate-200/70">
                  <p className="text-sm font-bold text-slate-800 flex items-center justify-between">
                    <span>🇦🇲 {line.armenianText}</span>
                    <button
                      onClick={() => speakText(line.armenianText, 'hy')}
                      className="text-amber-700 hover:text-amber-900 p-1 font-bold text-xs"
                      title="Արտասանել հայերեն"
                    >
                      🔊 🇦🇲
                    </button>
                  </p>
                </div>
              )}

              {/* Explanation tip if answered */}
              {answered && line.explanation && (
                <div className="mt-3 p-3 rounded-2xl bg-white border-2 border-indigo-200 text-xs font-bold text-indigo-950 flex items-center gap-2.5 shadow-sm">
                  <Sparkles className="w-4 h-4 text-yellow-500 shrink-0 fill-yellow-400" />
                  <span>{line.explanation}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
