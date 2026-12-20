import { useEffect, useState } from 'react';
import { SALON_INFO } from '../data/salonData';

let hasPreloaderFinishedOnce = false;

export function Preloader() {
  const [shouldRender, setShouldRender] = useState(() => !hasPreloaderFinishedOnce);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    if (hasPreloaderFinishedOnce) {
      setShouldRender(false);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let fadeTimer: number | undefined;
    let removeTimer: number | undefined;
    let safetyTimer: number | undefined;

    const finishPreloader = () => {
      if (hasPreloaderFinishedOnce) return;
      hasPreloaderFinishedOnce = true;

      if (prefersReducedMotion) {
        setShouldRender(false);
        return;
      }

      setIsFadingOut(true);
      removeTimer = window.setTimeout(() => {
        setShouldRender(false);
      }, 420);
    };

    const scheduleQuickHide = () => {
      const waitMs = prefersReducedMotion ? 0 : 420;
      fadeTimer = window.setTimeout(finishPreloader, waitMs);
    };

    if (document.readyState === 'complete') {
      scheduleQuickHide();
    } else {
      window.addEventListener('load', scheduleQuickHide, { once: true });
    }

    // Hard safety cap so the website is never blocked even if a slow external font/asset stalls
    safetyTimer = window.setTimeout(finishPreloader, prefersReducedMotion ? 50 : 1200);

    return () => {
      window.removeEventListener('load', scheduleQuickHide);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
      if (removeTimer !== undefined) window.clearTimeout(removeTimer);
      if (safetyTimer !== undefined) window.clearTimeout(safetyTimer);
    };
  }, []);

  if (!shouldRender) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-espresso px-6 text-ivory transition-opacity duration-500 ease-editorial ${
        isFadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <span className="font-serif text-[44px] font-medium tracking-[0.14em] text-ivory sm:text-[56px]">
          {SALON_INFO.shortMark}
        </span>
        <span className="mt-2 font-sans text-[14px] tracking-[0.2em] text-champagne">
          {SALON_INFO.cityLabel.toUpperCase()}
        </span>
        <div className="mt-7 h-[1px] w-40 overflow-hidden bg-ivory/20">
          <div className="h-full w-full bg-champagne animate-preloader-line" />
        </div>
      </div>
    </div>
  );
}
