import React, { useCallback, useEffect, useState } from 'react';
import { ArrowUp, ChevronsDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';

/**
 * Floating Scroll Controls when native browser scrollbars are hidden:
 * 1. Subtle transparent icon-only indicator when more scrollable content exists below.
 * 2. Transparent bottom-right smooth Back-to-Top icon button once the user scrolls down.
 */
export const ScrollAssistant: React.FC = () => {
  const { activePage } = useStore();
  const [canScrollDown, setCanScrollDown] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const evaluateScrollState = useCallback(() => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const viewportHeight = window.innerHeight || 0;
    const docHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );

    const remainingBelow = docHeight - (scrollTop + viewportHeight);
    setCanScrollDown(remainingBelow > 64);
    setShowBackToTop(scrollTop > 200);
  }, []);

  useEffect(() => {
    evaluateScrollState();
    const rafId = window.requestAnimationFrame(evaluateScrollState);
    const timerId = window.setTimeout(evaluateScrollState, 180);

    window.addEventListener('scroll', evaluateScrollState, { passive: true });
    window.addEventListener('resize', evaluateScrollState, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(evaluateScrollState)
        : null;
    if (resizeObserver && document.body) {
      resizeObserver.observe(document.body);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      window.removeEventListener('scroll', evaluateScrollState);
      window.removeEventListener('resize', evaluateScrollState);
      resizeObserver?.disconnect();
    };
  }, [evaluateScrollState, activePage]);

  const handleScrollDown = () => {
    window.scrollBy({
      top: Math.round(window.innerHeight * 0.72),
      behavior: 'smooth',
    });
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!canScrollDown && !showBackToTop) {
    return null;
  }

  return (
    <div className="fixed right-1.5 sm:right-5 bottom-[84px] md:bottom-6 z-40 flex flex-col items-center gap-1.5 pointer-events-none">
      {/* Transparent Smooth Scroll-To-Top Icon Button (Bottom-Right Corner) */}
      {showBackToTop && (
        <button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Kembali ke atas halaman"
          title="Kembali ke atas"
          className="pointer-events-auto min-h-[44px] min-w-[44px] w-11 h-11 rounded-full bg-[#113628]/18 hover:bg-[#113628]/35 backdrop-blur-[2px] border border-[#113628]/15 text-[#113628]/70 hover:text-[#113628] flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.2]" />
        </button>
      )}

      {/* Transparent Icon-Only Scroll-Down Notification when more content exists below */}
      {canScrollDown && (
        <button
          type="button"
          onClick={handleScrollDown}
          aria-label="Masih ada konten di bawah, gulir ke bawah"
          title="Gulir ke bawah"
          className="pointer-events-auto min-h-[44px] min-w-[44px] w-11 h-11 bg-transparent border-0 text-[#113628]/45 hover:text-[#113628]/80 flex items-center justify-center transition-colors duration-200 cursor-pointer drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]"
        >
          <ChevronsDown className="w-5 h-5 stroke-[2.2] animate-scroll-hint" />
        </button>
      )}
    </div>
  );
};
