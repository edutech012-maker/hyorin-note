'use client';

import { useState } from 'react';
import { AnalysisResult } from '@/utils/types';

interface ResultDisplayProps {
  result: AnalysisResult;
}

/**
 * AI 분석 결과 및 생성된 문제 표시 컴포넌트
 */
export default function ResultDisplay({ result }: ResultDisplayProps) {
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});
  const [showFillAnswers, setShowFillAnswers] = useState<Record<number, boolean>>({});

  const toggleAnswer = (idx: number) =>
    setShowAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }));

  const toggleFillAnswer = (idx: number) =>
    setShowFillAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="w-full space-y-6 slide-up">
      {/* 주제 분석 */}
      <div className="bg-white/90 rounded-3xl shadow-lg p-6 border-2 border-amber-100">
        <h3 className="text-xl font-black text-amber-700 mb-4 flex items-center gap-2">
          <span>🔍</span>
          <span>문제 분석</span>
          <span className="star star-1">✨</span>
        </h3>
        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-4 mb-4 border border-amber-100">
          <p className="text-xs text-amber-500 font-bold mb-1 flex items-center gap-1">
            <span>⭐</span> 주제
          </p>
          <p className="text-amber-800 font-black text-lg">{result.topic}</p>
        </div>
        <p className="text-gray-700 leading-relaxed">{result.analysis}</p>
      </div>

      {/* 핵심 개념 */}
      <div className="bg-white/90 rounded-3xl shadow-lg p-6 border-2 border-orange-100">
        <h3 className="text-xl font-black text-orange-700 mb-4 flex items-center gap-2">
          <span>💡</span>
          <span>핵심 개념</span>
          <span className="heart-pulse">🌟</span>
        </h3>
        <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-4 mb-4 border border-orange-100">
          <p className="text-orange-800 leading-relaxed">{result.conceptSummary}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {result.keyConcepts.map((kc, i) => (
            <div key={i} className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-4 border border-amber-100">
              <p className="font-black text-amber-700 mb-1 flex items-center gap-1">
                <span className="bg-gradient-to-br from-amber-500 to-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-black">
                  {i + 1}
                </span>
                {kc.concept}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">{kc.explanation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 유사 문제 */}
      <div className="bg-white/90 rounded-3xl shadow-lg p-6 border-2 border-yellow-200">
        <h3 className="text-xl font-black text-yellow-700 mb-4 flex items-center gap-2">
          <span>📝</span>
          <span>유사 문제 ({result.similarQuestions.length}문제)</span>
          <span className="star star-3">⭐</span>
        </h3>
        <div className="space-y-4">
          {result.similarQuestions.map((q, i) => (
            <div key={i} className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-5 border border-yellow-200">
              <div className="flex items-start gap-3 mb-3">
                <span className="bg-gradient-to-br from-yellow-500 to-amber-500 text-white text-sm font-black rounded-full w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-gray-800 font-bold leading-relaxed">{q.question}</p>
              </div>

              {q.type === 'multiple_choice' && q.options && (
                <div className="ml-10 space-y-2 mb-3">
                  {q.options.map((opt, j) => (
                    <div
                      key={j}
                      className={`px-4 py-2 rounded-xl text-sm border-2 transition-colors ${
                        showAnswers[i] && opt.startsWith(q.answer.charAt(0))
                          ? 'bg-amber-100 border-amber-400 font-black text-amber-700'
                          : 'bg-white border-yellow-100 text-gray-700'
                      }`}
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              )}

              <div className="ml-10">
                <button
                  onClick={() => toggleAnswer(i)}
                  className="text-sm px-4 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-black hover:from-amber-400 hover:to-orange-400 transition-all"
                >
                  {showAnswers[i] ? '답 숨기기 🙈' : '정답 확인 ⭐'}
                </button>
                {showAnswers[i] && (
                  <div className="mt-3 bg-white rounded-xl p-4 border-2 border-amber-200 slide-up">
                    <p className="text-amber-700 font-black mb-1">⭐ 정답: {q.answer}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{q.explanation}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 빈칸 뚫기 */}
      <div className="bg-white/90 rounded-3xl shadow-lg p-6 border-2 border-lime-200">
        <h3 className="text-xl font-black text-lime-700 mb-2 flex items-center gap-2">
          <span>✏️</span>
          <span>빈칸 뚫기 (10문제)</span>
          <span className="heart-pulse">🌟</span>
        </h3>
        <p className="text-sm text-lime-500 font-bold mb-4 flex items-center gap-1">
          <span>✨</span> 핵심 개념 단원 정리 빈칸 문제
        </p>
        <div className="space-y-4">
          {result.fillInBlanks.map((f, i) => (
            <div key={i} className="bg-gradient-to-br from-lime-50 to-green-50 rounded-2xl p-5 border border-lime-100">
              <div className="flex items-start gap-3 mb-3">
                <span className="bg-gradient-to-br from-lime-500 to-green-500 text-white text-sm font-black rounded-full w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-gray-800 font-bold leading-relaxed">{f.question}</p>
              </div>
              <div className="ml-10">
                <p className="text-xs text-lime-500 font-bold mb-2 flex items-center gap-1">
                  <span>💡</span> 힌트: {f.hint}
                </p>
                <button
                  onClick={() => toggleFillAnswer(i)}
                  className="text-sm px-4 py-1.5 bg-gradient-to-r from-lime-500 to-green-500 text-white rounded-full font-black hover:from-lime-400 hover:to-green-400 transition-all"
                >
                  {showFillAnswers[i] ? '답 숨기기 🙈' : '정답 확인 ⭐'}
                </button>
                {showFillAnswers[i] && (
                  <div className="mt-3 bg-white rounded-xl p-3 border-2 border-lime-200 slide-up">
                    <p className="text-lime-700 font-black flex items-center gap-1">
                      <span>⭐</span> {f.answer}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
