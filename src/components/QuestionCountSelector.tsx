'use client';

const COUNT_OPTIONS = [1, 3, 5, 10, 15, 20];

interface QuestionCountSelectorProps {
  count: number;
  onChange: (count: number) => void;
}

/**
 * 생성할 문제 개수 선택 컴포넌트
 */
export default function QuestionCountSelector({ count, onChange }: QuestionCountSelectorProps) {
  return (
    <div className="w-full">
      <h2 className="text-lg font-black text-amber-700 mb-3 flex items-center gap-2">
        <span>🔢</span>
        <span>문제 개수 선택</span>
        <span className="text-amber-500 font-normal text-sm">(유사 문제 개수)</span>
      </h2>
      <div className="flex flex-wrap gap-3">
        {COUNT_OPTIONS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`
              w-14 h-14 rounded-2xl border-2 font-black text-lg
              transition-all duration-200 shadow-sm
              ${count === n
                ? 'bg-gradient-to-br from-amber-500 to-orange-500 border-amber-400 text-white scale-110 shadow-md ring-2 ring-offset-1 ring-amber-300'
                : 'bg-white/80 border-amber-200 text-amber-600 hover:border-amber-400 hover:bg-amber-50'
              }
            `}
          >
            {n}
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm text-amber-500">
        <span>⭐</span>
        {' '}선택된 개수:{' '}
        <span className="font-black text-amber-700">{count}문제</span>
        {' '}+ 빈칸 뚫기 10문제 (항상 제공)
        {' '}<span className="heart-pulse">🌟</span>
      </p>
    </div>
  );
}
