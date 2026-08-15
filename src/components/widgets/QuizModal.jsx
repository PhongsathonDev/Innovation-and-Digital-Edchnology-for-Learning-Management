import React, { useState } from 'react';
import { X, CheckCircle2, XCircle, Sparkles, RotateCcw, Award, ArrowRight } from 'lucide-react';
import { quizzes } from '../../data/quizData';
import { chapters } from '../../data/chaptersData';

export default function QuizModal({ isOpen, onClose, initialChapterId = 'chapter-1', onCompleteChapter }) {
  const [selectedChapter, setSelectedChapter] = useState(initialChapterId);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // { qId: selectedOptionIndex }
  const [showResults, setShowResults] = useState(false);

  if (!isOpen) return null;

  const currentQuestions = quizzes[selectedChapter] || quizzes['chapter-1'];
  const currentQ = currentQuestions[currentQuestionIndex];
  const totalQuestions = currentQuestions.length;

  const handleSelectOption = (optIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQ.id]: optIndex
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
      if (onCompleteChapter) {
        onCompleteChapter(selectedChapter);
      }
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setShowResults(false);
  };

  const handleSwitchChapter = (chId) => {
    setSelectedChapter(chId);
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setShowResults(false);
  };

  // Calculate score
  let correctCount = 0;
  currentQuestions.forEach(q => {
    if (selectedAnswers[q.id] === q.correctAnswer) {
      correctCount++;
    }
  });

  const percentage = Math.round((correctCount / totalQuestions) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                แบบทดสอบประเมินความรู้ (Knowledge Quiz)
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                ทดสอบความเข้าใจและเตรียมความพร้อมสอบ
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chapter Selection Pills */}
        <div className="p-3.5 bg-slate-100/70 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 overflow-x-auto">
          {chapters.map(ch => (
            <button
              key={ch.id}
              onClick={() => handleSwitchChapter(ch.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                selectedChapter === ch.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {typeof ch.number === 'number' ? `บทที่ ${ch.number}` : ch.number}
            </button>
          ))}
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {!showResults ? (
            <div className="space-y-6">
              {/* Progress and Question count */}
              <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 font-medium">
                <span className="font-bold text-brand-600 dark:text-brand-400">
                  คำถามที่ {currentQuestionIndex + 1} จาก {totalQuestions}
                </span>
                <span>
                  ตอบแล้ว {Object.keys(selectedAnswers).length}/{totalQuestions} ข้อ
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-brand-500 transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
                />
              </div>

              {/* Question text */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 shadow-sm">
                <p className="font-bold text-lg sm:text-xl text-slate-900 dark:text-white leading-relaxed">
                  {currentQ.question}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-3.5">
                {currentQ.options.map((opt, optIdx) => {
                  const isSelected = selectedAnswers[currentQ.id] === optIdx;

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectOption(optIdx)}
                      className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-start gap-4 ${
                        isSelected
                          ? 'bg-brand-50 dark:bg-brand-950/70 border-brand-500 text-brand-950 dark:text-brand-100 ring-2 ring-brand-500/20 font-semibold shadow-sm'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <span className={`w-7 h-7 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected 
                          ? 'bg-brand-600 text-white' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}>
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="text-base sm:text-lg leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Results Screen */
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto ring-8 ring-emerald-50 dark:ring-emerald-900/30">
                <Award className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  ผลการทดสอบ: {percentage}%
                </h4>
                <p className="text-base text-slate-600 dark:text-slate-400 mt-1.5 font-medium">
                  ตอบถูก {correctCount} จากทั้งหมด {totalQuestions} ข้อ
                </p>
              </div>

              {/* Breakdown of each question */}
              <div className="space-y-4 text-left max-w-xl mx-auto pt-6 border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
                  เฉลยและคำอธิบายโดยละเอียด:
                </p>

                {currentQuestions.map((q, idx) => {
                  const userAns = selectedAnswers[q.id];
                  const isCorrect = userAns === q.correctAnswer;

                  return (
                    <div key={q.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-relaxed">
                          ข้อ {idx + 1}: {q.question}
                        </span>
                        {isCorrect ? (
                          <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center gap-1 shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" /> ถูกต้อง
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 flex items-center gap-1 shrink-0">
                            <XCircle className="w-3.5 h-3.5" /> ตอบผิด
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-base text-emerald-700 dark:text-emerald-400 font-bold">
                        ✓ คำตอบที่ถูกต้อง: {q.options[q.correctAnswer]}
                      </p>

                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 leading-relaxed">
                        💡 <strong>คำอธิบาย:</strong> {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex items-center justify-between">
          {!showResults ? (
            <>
              <button
                onClick={handlePrev}
                disabled={currentQuestionIndex === 0}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors"
              >
                ← ข้อก่อนหน้า
              </button>

              <button
                onClick={handleNext}
                disabled={selectedAnswers[currentQ.id] === undefined}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-brand-600 hover:bg-brand-500 text-white shadow-md shadow-brand-600/20 disabled:opacity-40 transition-all active:scale-95"
              >
                <span>{currentQuestionIndex === totalQuestions - 1 ? 'ส่งคำตอบ' : 'ข้อถัดไป'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="flex items-center justify-between w-full">
              <button
                onClick={handleRestart}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
              >
                <RotateCcw className="w-4 h-4" /> ทำใหม่อีกครั้ง
              </button>

              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
