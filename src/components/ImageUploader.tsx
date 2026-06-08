'use client';

import { useRef, useState, useCallback } from 'react';

interface ImageUploaderProps {
  onImageSelect: (file: File, preview: string) => void;
  preview: string | null;
}

/**
 * 문제 사진 업로드 컴포넌트 (드래그앤드롭 + 클릭)
 */
export default function ImageUploader({ onImageSelect, preview }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        onImageSelect(file, e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="w-full">
      <h2 className="text-lg font-black text-amber-700 mb-3 flex items-center gap-2">
        <span>📷</span>
        <span>문제 사진 업로드</span>
        <span className="text-amber-500 font-normal text-sm">사진을 올려줘!</span>
      </h2>
      <div
        className={`
          relative border-3 border-dashed rounded-3xl p-6 text-center cursor-pointer
          transition-all duration-200 min-h-[180px] flex flex-col items-center justify-center
          ${isDragging
            ? 'border-amber-500 bg-amber-50 scale-[1.02]'
            : 'border-amber-300 bg-white/60 hover:border-amber-400 hover:bg-amber-50/60'
          }
        `}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleChange}
        />

        {preview ? (
          <div className="w-full">
            <img
              src={preview}
              alt="업로드된 문제"
              className="max-h-64 mx-auto rounded-2xl shadow-md object-contain border-2 border-amber-100"
            />
            <p className="mt-3 text-sm text-amber-600 font-bold">
              ⭐ 클릭하거나 새 사진을 드래그해서 교체해줘!
            </p>
          </div>
        ) : (
          <>
            <div className="text-5xl mb-3">🖼️</div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">⭐</span>
              <p className="text-amber-700 font-black text-base">
                문제 사진을 여기에 드래그하거나 클릭!
              </p>
              <span className="text-2xl">⭐</span>
            </div>
            <p className="text-amber-400 text-sm">
              JPG, PNG, WEBP 지원 · 최대 10MB
            </p>
            <div className="mt-4 px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-sm font-black shadow hover:from-amber-400 hover:to-orange-400 transition-all">
              🌟 파일 선택하기
            </div>
          </>
        )}
      </div>
    </div>
  );
}
