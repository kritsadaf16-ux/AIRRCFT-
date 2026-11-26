import React from 'react';

interface HeaderProps {
  onJumpToIdentifier: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onJumpToIdentifier }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          AeroSpotter
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="หลัก"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#catalog"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            คลังเครื่องบินรบ
          </a>
          <a
            href="#identifier"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            ตัวช่วยระบุรุ่น
          </a>
          <a
            href="#compare"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            เปรียบเทียบสมรรถนะ
          </a>
          <a
            href="#guide"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            หลักการสังเกตสัญชาติ
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onJumpToIdentifier}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            ระบุชนิดเครื่องบิน
          </button>
        </div>
      </div>
    </header>
  );
};
