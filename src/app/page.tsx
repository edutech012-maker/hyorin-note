'use client';

import { useState } from 'react';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import QuestionCountSelector from '@/components/QuestionCountSelector';
import ResultDisplay from '@/components/ResultDisplay';
import { Subject, AnalysisResult } from '@/utils/types';

const FALLING_ITEMS = [
  { left: '5%', delay: '0s', duration: '7s', emoji: '⭐' },
  { left: '15%', delay: '1.5s', duration: '9s', emoji: '🌟' },
  { left: '25%', delay: '3s', duration: '6s', emoji: '✨' },
  { left: '40%', delay: '0.8s', duration: '8s', emoji: '⭐' },
  { left: '55%', delay: '2.2s', duration: '7.5s', emoji: '🌟' },
  { left: '70%', delay: '4s', duration: '6.5s', emoji: '✨' },
  { left: '80%', delay: '1s', duration: '9.5s', emoji: '⭐' },
  { left: '90%', delay: '3.5s', duration: '8s', emoji: '🌟' },
];

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File, preview: string) => {
    setImageFile(file);
    setImagePreview(preview);
    setResult(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!subject) { setError('과목을 선택해주세요!'); return; }
    if (!imageFile || !imagePreview) { setError('문제 사진을 업로드해주세요!'); return; }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: imagePreview, subject, count }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? '문제 생성에 실패했습니다.');
      }

      setResult(data as AnalysisResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubject(null);
    setImageFile(null);
    setImagePreview(null);
    setCount(5);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* 별 떨어지기 효과 */}
      {FALLING_ITEMS.map((p, i) => (
        <span
          key={i}
          className="falling-item"
          style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration }}
        >
          {p.emoji}
        </span>
      ))}

      {/* 상단 장식 바 */}
      <div className="fixed top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 z-50" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-10 pb-24">
        {/* 헤더 */}
        <header className="text-center mb-10">
          <div className="flex justify-center items-end gap-3 mb-3">
            <span className="text-4xl star star-1">⭐</span>
            <span className="text-5xl bounce-cute">🌟</span>
            <span className="text-3xl heart-pulse">💛</span>
            <span className="text-5xl bounce-cute" style={{ animationDelay: '0.3s' }}>🌟</span>
            <span className="text-4xl star star-3">⭐</span>
          </div>

          <div className="inline-block bg-white/70 backdrop-blur-sm rounded-3xl px-8 py-4 shadow-lg border-2 border-amber-200">
            <h1 className="text-3xl md:text-4xl font-black text-amber-700 tracking-tight drop-shadow-sm">
              심효린의 오답노트
            </h1>
            <div className="flex items-center justify-center gap-2 mt-1">
              <span className="text-amber-600 font-bold text-sm">AI와 함께하는</span>
              <span className="text-orange-500 font-bold text-sm">스마트 문제 생성기</span>
              <span className="text-xl star star-2">✨</span>
            </div>
          </div>

          <p className="mt-3 text-amber-600 text-base font-medium">
            💛 문제 사진을 올리면 AI가 유사 문제를 만들어줄게요!
          </p>
        </header>

        {/* 메인 카드 */}
        <div className="bg-white/75 backdrop-blur-sm rounded-3xl shadow-xl border-2 border-amber-100 p-6 md:p-8 space-y-8">
          {/* 미니 장식 */}
          <div className="flex items-center gap-2 text-xs text-amber-500 font-bold">
            <span>⭐</span>
            <span>AI가 열심히 도와줄게요~</span>
            <span className="heart-pulse">💛</span>
          </div>

          {/* 과목 선택 */}
          <SubjectSelector selected={subject} onChange={setSubject} />

          {/* 이미지 업로드 */}
          <ImageUploader onImageSelect={handleImageSelect} preview={imagePreview} />

          {/* 문제 개수 선택 */}
          <QuestionCountSelector count={count} onChange={setCount} />

          {/* 오류 메시지 */}
          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 text-red-600 text-sm font-bold flex items-center gap-2">
              <span className="text-xl">⚠️</span>
              <span>앗! {error}</span>
            </div>
          )}

          {/* 문제생성하기 버튼 */}
          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`
              w-full py-5 rounded-3xl text-xl font-black tracking-wide
              transition-all duration-300 shadow-lg
              flex items-center justify-center gap-3 border-2
              ${loading
                ? 'bg-amber-200 border-amber-200 text-amber-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 border-amber-400 text-white hover:from-amber-400 hover:via-yellow-400 hover:to-orange-400 hover:shadow-xl hover:scale-[1.02] active:scale-100'
              }
            `}
          >
            {loading ? (
              <>
                <svg className="spinner w-6 h-6 border-3 border-amber-400 border-t-transparent rounded-full" viewBox="0 0 24 24" />
                <span>AI가 문제를 만드는 중...</span>
                <span>⭐</span>
              </>
            ) : (
              <>
                <span className="text-2xl">✨</span>
                <span>문제생성하기</span>
                <span className="star star-1">⭐</span>
              </>
            )}
          </button>
        </div>

        {/* 결과 표시 */}
        {result && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-black text-amber-700 flex items-center gap-2">
                <span>⭐</span>
                <span>생성 결과</span>
                <span className="star star-2">✨</span>
              </h2>
              <button
                onClick={handleReset}
                className="text-sm px-4 py-2 bg-white border-2 border-amber-200 text-amber-600 rounded-full hover:bg-amber-50 transition-colors font-bold"
              >
                ↩ 처음으로
              </button>
            </div>
            <ResultDisplay result={result} />
          </div>
        )}

        {/* 로딩 중 안내 */}
        {loading && (
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-3 bg-white/80 rounded-2xl px-6 py-4 shadow-md border-2 border-amber-100">
              <svg className="spinner w-6 h-6 border-2 border-amber-400 border-t-transparent rounded-full" viewBox="0 0 24 24" />
              <p className="text-amber-700 font-bold">
                AI가 열심히 문제를 분석하고 있어요... 조금만 기다려줘요 ⭐💛
              </p>
            </div>
          </div>
        )}

        {/* 푸터 */}
        <footer className="mt-12 text-center text-amber-400 text-xs font-medium">
          <span className="star star-4">⭐</span>
          {' '}AI와 함께하는 심효린의 오답노트{' '}
          <span className="heart-pulse">💛</span>
        </footer>
      </div>
    </div>
  );
}
