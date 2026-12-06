import React from 'react';

interface TopBarProps {
  onSignGuestbookClick: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onSignGuestbookClick }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#060911]/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#F5C451] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] rounded"
        >
          Chapter Twenty
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/75"
        >
          <a
            href="#countdown"
            className="hover:text-[#F5C451] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] rounded"
          >
            Countdown
          </a>
          <a
            href="#digital-card"
            className="hover:text-[#F5C451] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] rounded"
          >
            The Card
          </a>
          <a
            href="#gallery"
            className="hover:text-[#F5C451] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] rounded"
          >
            Gallery
          </a>
          <a
            href="#guestbook"
            className="hover:text-[#F5C451] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] rounded"
          >
            Guestbook
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onSignGuestbookClick}
            className="px-4 py-2 text-xs sm:text-sm font-semibold bg-[#F5C451] text-[#060911] rounded-lg hover:bg-[#F7D06B] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#060911]"
          >
            Sign Guestbook
          </button>
        </div>
      </div>
    </header>
  );
};
