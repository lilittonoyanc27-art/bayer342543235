import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Swords, Trophy, Flame, RotateCcw, CheckCircle2, XCircle, Volume2, Sparkles, User, HelpCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from './data';
import { Question, PlayerId, TenseType } from './types';
import { soundManager, speakText } from './audio';

interface DuelModeProps {
  gorScore: number;
  setGorScore: React.Dispatch<React.SetStateAction<number>>;
  gayaneScore: number;
  setGayaneScore: React.Dispatch<React.SetStateAction<number>>;
}

export const DuelMode: React.FC<DuelModeProps> = ({
  gorScore,
  setGorScore,
  gayaneScore,
  setGayaneScore,
}) => {
  // Game setup
  const [selectedTense, setSelectedTense] = useState<TenseType>('mixed');
  const [gameMode, setGameMode] = useState<'1v1' | 'solo_gor' | 'solo_gayane'>('1v1');
  const [isPlaying, setIsPlaying] = useState(false);

  // Active game state
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activePlayer, setActivePlayer] = useState<PlayerId>('gor');
  
  // Current game round stats
  const [roundGorScore, setRoundGorScore] = useState(0);
  const [roundGayaneScore, setRoundGayaneScore] = useState(0);
  const [streak, setStreak] = useState(0);

  // Selection state
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  // Game completed modal
  const [gameOver, setGameOver] = useState(false);

  // Shuffle & prepare questions
  const startGame = () => {
    soundManager.playClick();
    let filtered = [...QUIZ_QUESTIONS];
    if (selectedTense === 'present') {
      filtered = filtered.filter((q) => q.tense === 'present');
    } else if (selectedTense === 'past') {
      filtered = filtered.filter((q) => q.tense === 'past');
    }
    
    // Shuffle
    const shuffled = filtered.sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setActivePlayer('gor');
    setRoundGorScore(0);
    setRoundGayaneScore(0);
    setStreak(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setGameOver(false);
    setIsPlaying(true);
  };

  const currentQ = questions[currentIndex];

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    
    setSelectedOption(option);
    setIsAnswered(true);

    const correct = option === currentQ.spanishCorrect;
    setIsCorrect(correct);

    if (correct) {
      soundManager.playCorrect();
      setStreak((prev) => prev + 1);

      if (activePlayer === 'gor') {
        setRoundGorScore((prev) => prev + 10 + streak * 2);
        setGorScore((prev) => prev + 10);
      } else {
        setRoundGayaneScore((prev) => prev + 10 + streak * 2);
        setGayaneScore((prev) => prev + 10);
      }

      if (streak >= 2) {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.7 },
        });
      }
    } else {
      soundManager.playWrong();
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    soundManager.playClick();
    setSelectedOption(null);
    setIsAnswered(false);
    setShowExplanation(false);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      // Switch turn in 1v1 mode
      if (gameMode === '1v1') {
        setActivePlayer((prev) => (prev === 'gor' ? 'gayane' : 'gor'));
      }
    } else {
      // Game finished
      setGameOver(true);
      soundManager.playFanfare();
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      {!isPlaying ? (
        /* Setup Screen */
        <div className="bg-white border-b-[8px] border-slate-200 rounded-[32px] p-6 md:p-10 space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500 text-white text-xs font-black uppercase tracking-widest shadow-md">
              <Swords className="w-4 h-4" />
              <span>Մրցույթ Գոռ & Գայանե</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              Ո՞վ ավելի շատ կպատասխանի: 🏆
            </h2>
            <p className="text-slate-600 text-sm max-w-lg mx-auto font-medium">
              Ստուգեք իսպաներենի գիտելիքները (Presente և Pasado) հետաքրքիր մրցակցային ռեժիմում:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Mode selection */}
            <div className="bg-amber-50/60 p-5 rounded-2xl border-2 border-amber-200 space-y-3">
              <label className="text-xs font-black text-amber-900 uppercase tracking-wider block">
                Մենամարտի ձևաչափ:
              </label>
              <div className="space-y-2.5">
                <button
                  onClick={() => setGameMode('1v1')}
                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between font-bold text-sm ${
                    gameMode === '1v1'
                      ? 'bg-indigo-600 border-indigo-700 text-white shadow-md'
                      : 'bg-white border-amber-200 text-slate-700 hover:border-indigo-400'
                  }`}
                >
                  <div>
                    <div>⚔️ Հերթականությամբ մենամարտ (1-ը 1-ի դեմ)</div>
                    <div className={`text-xs ${gameMode === '1v1' ? 'text-indigo-200' : 'text-slate-500'}`}>
                      Գոռը և Գայանեն պատասխանում են հերթով
                    </div>
                  </div>
                  {gameMode === '1v1' && <CheckCircle2 className="w-5 h-5 text-yellow-300" />}
                </button>

                <button
                  onClick={() => setGameMode('solo_gor')}
                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between font-bold text-sm ${
                    gameMode === 'solo_gor'
                      ? 'bg-blue-600 border-blue-700 text-white shadow-md'
                      : 'bg-white border-amber-200 text-slate-700 hover:border-blue-400'
                  }`}
                >
                  <div>
                    <div>🦁 Խաղում է Գոռը</div>
                    <div className={`text-xs ${gameMode === 'solo_gor' ? 'text-blue-200' : 'text-slate-500'}`}>
                      Գոռի անհատական մարզում
                    </div>
                  </div>
                  {gameMode === 'solo_gor' && <CheckCircle2 className="w-5 h-5 text-yellow-300" />}
                </button>

                <button
                  onClick={() => setGameMode('solo_gayane')}
                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between font-bold text-sm ${
                    gameMode === 'solo_gayane'
                      ? 'bg-pink-600 border-pink-700 text-white shadow-md'
                      : 'bg-white border-amber-200 text-slate-700 hover:border-pink-400'
                  }`}
                >
                  <div>
                    <div>🌸 Խաղում է Գայանեն</div>
                    <div className={`text-xs ${gameMode === 'solo_gayane' ? 'text-pink-200' : 'text-slate-500'}`}>
                      Գայանեի անհատական մարզում
                    </div>
                  </div>
                  {gameMode === 'solo_gayane' && <CheckCircle2 className="w-5 h-5 text-yellow-300" />}
                </button>
              </div>
            </div>

            {/* Tense selection */}
            <div className="bg-indigo-50/60 p-5 rounded-2xl border-2 border-indigo-200 space-y-3">
              <label className="text-xs font-black text-indigo-900 uppercase tracking-wider block">
                Քերականական ժամանակ:
              </label>
              <div className="space-y-2.5">
                <button
                  onClick={() => setSelectedTense('mixed')}
                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between font-bold text-sm ${
                    selectedTense === 'mixed'
                      ? 'bg-yellow-400 border-yellow-600 text-indigo-950 shadow-md'
                      : 'bg-white border-indigo-200 text-slate-700 hover:border-yellow-400'
                  }`}
                >
                  <div>
                    <div>⚡ Presente + Pasado</div>
                    <div className={`text-xs ${selectedTense === 'mixed' ? 'text-indigo-900 font-semibold' : 'text-slate-500'}`}>
                      Երկու ժամանակների խառը ռեժիմ
                    </div>
                  </div>
                  {selectedTense === 'mixed' && <CheckCircle2 className="w-5 h-5 text-indigo-950" />}
                </button>

                <button
                  onClick={() => setSelectedTense('present')}
                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between font-bold text-sm ${
                    selectedTense === 'present'
                      ? 'bg-amber-500 border-amber-600 text-white shadow-md'
                      : 'bg-white border-indigo-200 text-slate-700 hover:border-amber-400'
                  }`}
                >
                  <div>
                    <div>☀️ Presente (Ներկա ժամանակ)</div>
                    <div className={`text-xs ${selectedTense === 'present' ? 'text-amber-100' : 'text-slate-500'}`}>
                      Գործողություններ հիմա և կանոնավոր
                    </div>
                  </div>
                  {selectedTense === 'present' && <CheckCircle2 className="w-5 h-5 text-yellow-300" />}
                </button>

                <button
                  onClick={() => setSelectedTense('past')}
                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between font-bold text-sm ${
                    selectedTense === 'past'
                      ? 'bg-emerald-600 border-emerald-700 text-white shadow-md'
                      : 'bg-white border-indigo-200 text-slate-700 hover:border-emerald-400'
                  }`}
                >
                  <div>
                    <div>🌙 Pasado (Անցյալ ժամանակ)</div>
                    <div className={`text-xs ${selectedTense === 'past' ? 'text-emerald-100' : 'text-slate-500'}`}>
                      Ավարտված գործողություններ անցյալում
                    </div>
                  </div>
                  {selectedTense === 'past' && <CheckCircle2 className="w-5 h-5 text-yellow-300" />}
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={startGame}
            className="w-full py-4 rounded-2xl bg-yellow-400 text-indigo-950 font-black text-xl border-b-4 border-yellow-600 hover:bg-yellow-300 shadow-xl transition-all transform active:border-b-0 active:translate-y-1 flex items-center justify-center gap-3 uppercase tracking-wider"
          >
            <Swords className="w-7 h-7" />
            <span>Սկսել Մենամարտը:</span>
          </button>
        </div>
      ) : gameOver ? (
        /* Results Screen */
        <div className="bg-white border-b-[8px] border-slate-200 rounded-[32px] p-6 md:p-10 space-y-6 text-center shadow-2xl">
          <div className="w-20 h-20 rounded-full bg-yellow-400 border-4 border-yellow-600 flex items-center justify-center mx-auto shadow-xl">
            <Trophy className="w-10 h-10 text-indigo-950" />
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-1">
              Մենամարտը Ավարտվեց: 🎉
            </h2>
            <p className="text-slate-600 text-base font-semibold">Իսպաներենի հիանալի մարզում:</p>
          </div>

          {/* Scores comparison */}
          <div className="grid grid-cols-2 gap-5 max-w-md mx-auto">
            <div className={`p-5 rounded-3xl border-4 ${roundGorScore >= roundGayaneScore ? 'bg-blue-50 border-blue-400 text-blue-900 shadow-lg' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
              <div className="text-2xl font-black flex items-center justify-center gap-1">
                <span>🦁</span> Գոռ
              </div>
              <div className="text-5xl font-black text-blue-600 my-2">{roundGorScore}</div>
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500">միավոր</div>
            </div>

            <div className={`p-5 rounded-3xl border-4 ${roundGayaneScore >= roundGorScore ? 'bg-pink-50 border-pink-400 text-pink-900 shadow-lg' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
              <div className="text-2xl font-black flex items-center justify-center gap-1">
                <span>🌸</span> Գայանե
              </div>
              <div className="text-5xl font-black text-pink-600 my-2">{roundGayaneScore}</div>
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500">միավոր</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-100 border-2 border-amber-300 max-w-md mx-auto shadow-sm">
            {roundGorScore > roundGayaneScore ? (
              <p className="text-lg font-black text-amber-950">
                🏆 Ռաունդի հաղթող: <span className="text-blue-700">Գոռ 🦁</span>! Շնորհավորում ենք:
              </p>
            ) : roundGayaneScore > roundGorScore ? (
              <p className="text-lg font-black text-amber-950">
                🏆 Ռաունդի հաղթող: <span className="text-pink-700">Գայանե 🌸</span>! Շնորհավորում ենք:
              </p>
            ) : (
              <p className="text-lg font-black text-indigo-900">
                🤝 Ոչ-ոքի: Գոռը և Գայանեն ցուցադրեցին հիանալի արդյունքներ:
              </p>
            )}
          </div>

          <div className="flex gap-4 max-w-md mx-auto">
            <button
              onClick={startGame}
              className="flex-1 py-4 rounded-2xl bg-yellow-400 text-indigo-950 font-black border-b-4 border-yellow-600 hover:bg-yellow-300 shadow-lg flex items-center justify-center gap-2 active:border-b-0 active:translate-y-1"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Ռևանշ:</span>
            </button>
            <button
              onClick={() => setIsPlaying(false)}
              className="px-6 py-4 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold border-b-4 border-slate-400 active:border-b-0 active:translate-y-1"
            >
              Կարգավորումներ
            </button>
          </div>
        </div>
      ) : (
        /* Active Game Play */
        <div className="space-y-4">
          {/* Top Bar: Progress & Active Player */}
          <div className="bg-white border-b-4 border-slate-200 rounded-3xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-lg">
            {/* Active Turn Indicator */}
            <div className="flex items-center gap-3">
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-black border-b-4 shadow-md ${
                  activePlayer === 'gor'
                    ? 'bg-blue-500 text-white border-blue-700'
                    : 'bg-pink-500 text-white border-pink-700'
                }`}
              >
                <span>{activePlayer === 'gor' ? '🦁' : '🌸'}</span>
                <span>Հերթը: {activePlayer === 'gor' ? 'Գոռ' : 'Գայանե'}</span>
              </div>

              {streak > 1 && (
                <div className="flex items-center gap-1.5 text-xs font-black text-orange-700 bg-orange-100 px-3 py-1.5 rounded-2xl border-2 border-orange-300 shadow-sm animate-bounce">
                  <Flame className="w-4 h-4 text-orange-600 fill-orange-500" />
                  <span>Շարք x{streak}!</span>
                </div>
              )}
            </div>

            {/* Question Progress */}
            <div className="text-xs font-bold text-slate-600 flex items-center gap-2">
              <span>Հարց {currentIndex + 1} / {questions.length}-ից</span>
              <span className={`px-2.5 py-1 rounded-xl text-[11px] uppercase font-black ${
                currentQ.tense === 'present' ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
              }`}>
                {currentQ.tense === 'present' ? 'Presente' : 'Pasado'}
              </span>
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white border-b-[8px] md:border-b-[10px] border-slate-200 rounded-[32px] p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                  Թարգմանեք իսպաներեն:
                </span>
                <button
                  onClick={() => speakText(currentQ.armenianText, 'hy')}
                  className="p-2.5 rounded-2xl bg-amber-100 text-amber-900 hover:bg-amber-200 border-2 border-amber-300 transition shadow-sm font-bold flex items-center gap-1.5 text-xs"
                  title="Արտասանել հայերեն տեքստը"
                >
                  <Volume2 className="w-4 h-4 text-amber-700" />
                  <span>🔊 🇦🇲</span>
                </button>
              </div>

              {/* Armenian text */}
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
                {currentQ.armenianText}
              </h3>
            </div>

            {/* Options list */}
            <div className="grid grid-cols-1 gap-3.5 pt-2">
              {currentQ.options.map((opt, idx) => {
                let btnStyle = 'bg-white border-4 border-slate-200 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40 shadow-sm';
                
                if (isAnswered) {
                  if (opt === currentQ.spanishCorrect) {
                    btnStyle = 'bg-emerald-100 border-4 border-emerald-500 text-emerald-950 font-black shadow-md';
                  } else if (opt === selectedOption) {
                    btnStyle = 'bg-rose-100 border-4 border-rose-500 text-rose-950 font-bold';
                  } else {
                    btnStyle = 'bg-slate-50 border-2 border-slate-200 text-slate-400 opacity-50';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(opt)}
                    disabled={isAnswered}
                    className={`w-full text-left p-4 rounded-2xl border transition-all text-base md:text-lg flex items-center justify-between font-bold ${btnStyle}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-900 border border-indigo-300 flex items-center justify-center text-xs font-black shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakText(opt, 'es');
                      }}
                      className="p-2 text-indigo-600 hover:text-indigo-900 hover:bg-indigo-100 rounded-xl transition font-bold"
                      title="Արտասանություն"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </button>
                );
              })}
            </div>

            {/* Answer Result & Explanation */}
            {isAnswered && (
              <div className="pt-2 space-y-4">
                <div
                  className={`p-4 rounded-2xl border-4 flex items-start gap-3.5 ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : 'bg-rose-50 border-rose-400 text-rose-950'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-7 h-7 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <div className="font-black text-lg">
                      {isCorrect
                        ? `Ապրես, ${activePlayer === 'gor' ? 'Գոռ 🦁' : 'Գայանե 🌸'}: Ճիշտ է: +${10 + streak * 2} միավոր`
                        : 'Սխալ է:'}
                    </div>
                    <p className="text-sm font-medium text-slate-700">{currentQ.explanation}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <button
                    onClick={() => speakText(currentQ.spanishCorrect, 'es')}
                    className="flex items-center gap-2 text-xs font-black text-indigo-700 hover:text-indigo-900 bg-indigo-50 px-3.5 py-2 rounded-xl border border-indigo-200"
                  >
                    <Volume2 className="w-4 h-4 text-indigo-600" />
                    <span>Լսել ճիշտ նախադասությունը 🔊</span>
                  </button>

                  <button
                    onClick={handleNextQuestion}
                    className="px-6 py-3.5 rounded-2xl bg-yellow-400 text-indigo-950 font-black border-b-4 border-yellow-600 hover:bg-yellow-300 shadow-md transition flex items-center justify-center gap-2 active:border-b-0 active:translate-y-1"
                  >
                    <span>{currentIndex + 1 === questions.length ? 'Ավարտել' : 'Հաջորդ հարցը'}</span>
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
