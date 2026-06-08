'use client';

import { Subject } from '@/utils/types';

interface SubjectSelectorProps {
  selected: Subject | null;
  onChange: (subject: Subject) => void;
}

const SUBJECTS: { name: Subject; icon: string; color: string; bg: string; border: string; selectedBg: string }[] = [
  { name: '국어', icon: '📚', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-400', selectedBg: 'bg-red-100' },
  { name: '영어', icon: '🔤', color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-400', selectedBg: 'bg-blue-100' },
  { name: '수학', icon: '🔢', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-500', selectedBg: 'bg-amber-100' },
  { name: '과학', icon: '🔬', color: 'text-green-700', bg: 'bg-green-50', border: 'border-green-400', selectedBg: 'bg-green-100' },
  { name: '역사', icon: '🏛️', color: 'text-orange-700', bg: 'bg-orange-50', border: 'border-orange-400', selectedBg: 'bg-orange-100' },
];

/**
 * 과목 선택 버튼 컴포넌트
 */
export default function SubjectSelector({ selected, onChange }: SubjectSelectorProps) {
  return (
    <div className="w-full">
      <h2 className="text-lg font-black text-amber-700 mb-3 flex items-center gap-2">
        <span>📖</span>
        <span>과목 선택</span>
        <span className="text-amber-500 font-normal text-sm">어떤 과목이야?</span>
      </h2>
      <div className="flex flex-wrap gap-3">
        {SUBJECTS.map((s) => {
          const isSelected = selected === s.name;
          return (
            <button
              key={s.name}
              onClick={() => onChange(s.name)}
              className={`
                flex items-center gap-2 px-5 py-3 rounded-2xl border-2 font-black text-base
                transition-all duration-200 shadow-sm
                ${isSelected
                  ? `${s.selectedBg} ${s.border} ${s.color} scale-110 shadow-md ring-2 ring-offset-1 ring-amber-300`
                  : 'bg-white/80 border-amber-200 text-amber-600 hover:border-amber-400 hover:bg-amber-50'
                }
              `}
            >
              <span className="text-xl">{s.icon}</span>
              <span>{s.name}</span>
              {isSelected && <span className="text-xs">⭐</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
