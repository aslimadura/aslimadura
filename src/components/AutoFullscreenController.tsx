import React, { useEffect, useRef, useState } from 'react';

interface VendorFullscreenElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
  mozRequestFullScreen?: () => Promise<void> | void;
  msRequestFullscreen?: () => Promise<void> | void;
}

interface VendorFullscreenDocument extends Document {
  webkitFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  webkitFullscreenEnabled?: boolean;
  mozFullScreenEnabled?: boolean;
  msFullscreenEnabled?: boolean;
}

export function isCurrentlyFullscreen(): boolean {
  if (typeof document === 'undefined') return false;
  const doc = document as VendorFullscreenDocument;
  return Boolean(
    doc.fullscreenElement ||
      doc.webkitFullscreenElement ||
      doc.mozFullScreenElement ||
      doc.msFullscreenElement
  );
}

export function isNativeFullscreenSupported(): boolean {
  if (typeof document === 'undefined') return false;
  const doc = document as VendorFullscreenDocument;
  const el = document.documentElement as VendorFullscreenElement;
  const hasMethod =
    typeof el.requestFullscreen === 'function' ||
    typeof el.webkitRequestFullscreen === 'function' ||
    typeof el.mozRequestFullScreen === 'function' ||
    typeof el.msRequestFullscreen === 'function';
  if (!hasMethod) return false;

  if (typeof doc.fullscreenEnabled === 'boolean') return doc.fullscreenEnabled;
  if (typeof doc.webkitFullscreenEnabled === 'boolean') {
    return doc.webkitFullscreenEnabled;
  }
  if (typeof doc.mozFullScreenEnabled === 'boolean') {
    return doc.mozFullScreenEnabled;
  }
  if (typeof doc.msFullscreenEnabled === 'boolean') {
    return doc.msFullscreenEnabled;
  }
  return true;
}

export function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

export function isInteractiveControl(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest(
      'button, a, [role="button"], [role="tab"], [role="switch"], summary, input[type="submit"], input[type="button"]'
    )
  );
}

export function requestBrowserFullscreen(): boolean {
  if (typeof document === 'undefined' || isCurrentlyFullscreen()) return false;

  const el = document.documentElement as VendorFullscreenElement;
  try {
    if (typeof el.requestFullscreen === 'function') {
      const result = el.requestFullscreen({ navigationUI: 'hide' });
      if (result && typeof result.catch === 'function') {
        result.catch(() => {
          // Silently ignore if disallowed by iframe sandbox or browser policy
        });
      }
      return true;
    }
    if (typeof el.webkitRequestFullscreen === 'function') {
      const result = el.webkitRequestFullscreen();
      if (result && typeof (result as Promise<void>).catch === 'function') {
        (result as Promise<void>).catch(() => {});
      }
      return true;
    }
    if (typeof el.mozRequestFullScreen === 'function') {
      el.mozRequestFullScreen();
      return true;
    }
    if (typeof el.msRequestFullscreen === 'function') {
      el.msRequestFullscreen();
      return true;
    }
  } catch {
    // Silently ignore restricted environments
  }

  // Mobile Safari / standalone fallback: collapse browser URL bar gently
  if (typeof window !== 'undefined' && window.scrollY === 0) {
    window.scrollTo({ top: 1, behavior: 'auto' });
  }
  return false;
}

/**
 * Keeps the viewport dynamically auto-fitted across all phones, tablets, and desktops
 * (100dvh + visualViewport sync + safe-area fit) and automatically enters native
 * full-screen mode whenever the user presses any button or interactive control.
 */
export const AutoFullscreenController: React.FC = () => {
  const hasPlayedInitialMotionRef = useRef(false);
  const lastAttemptTimestampRef = useRef(0);
  const motionTimerRef = useRef<number | null>(null);
  const veilTimerRef = useRef<number | null>(null);
  const [showMotionVeil, setShowMotionVeil] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    let rafId = 0;
    const syncViewportFit = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        const vv = window.visualViewport;
        const height = Math.round(vv?.height || window.innerHeight);
        if (height > 0) {
          document.documentElement.style.setProperty(
            '--app-dvh',
            `${height}px`
          );
        }
        document.documentElement.setAttribute(
          'data-fullscreen-active',
          isCurrentlyFullscreen() ? 'true' : 'false'
        );
      });
    };

    const playSmoothFullscreenPulse = () => {
      const rootEl = document.getElementById('root');
      if (rootEl) {
        rootEl.classList.remove('app-fullscreen-motion');
        // Force compositor-safe restart on next animation frame
        window.requestAnimationFrame(() => {
          rootEl.classList.add('app-fullscreen-motion');
        });
        if (motionTimerRef.current) window.clearTimeout(motionTimerRef.current);
        motionTimerRef.current = window.setTimeout(() => {
          rootEl.classList.remove('app-fullscreen-motion');
        }, 400);
      }

      setShowMotionVeil(true);
      if (veilTimerRef.current) window.clearTimeout(veilTimerRef.current);
      veilTimerRef.current = window.setTimeout(() => {
        setShowMotionVeil(false);
      }, 460);
    };

    const attemptFullscreen = () => {
      if (isCurrentlyFullscreen()) return;

      const now = Date.now();
      if (now - lastAttemptTimestampRef.current < 700) return;
      lastAttemptTimestampRef.current = now;

      document.documentElement.setAttribute('data-fullscreen-activated', 'true');

      const requestedNative =
        isNativeFullscreenSupported() && requestBrowserFullscreen();

      // If native fullscreen isn't supported (e.g. iOS Safari), play smooth pulse once on first tap
      if (!requestedNative && !hasPlayedInitialMotionRef.current) {
        hasPlayedInitialMotionRef.current = true;
        playSmoothFullscreenPulse();
        requestBrowserFullscreen();
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (isCurrentlyFullscreen()) return;
      // Trigger on any button/interactive tap OR first tap anywhere on the page
      if (
        !hasPlayedInitialMotionRef.current ||
        isInteractiveControl(event.target)
      ) {
        if (isEditableTarget(event.target)) return;
        attemptFullscreen();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isCurrentlyFullscreen()) return;
      if (event.key === 'Escape' || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (isEditableTarget(event.target)) return;
      attemptFullscreen();
    };

    const handleFullscreenChange = () => {
      const active = isCurrentlyFullscreen();
      document.documentElement.setAttribute(
        'data-fullscreen-active',
        active ? 'true' : 'false'
      );
      if (active) {
        hasPlayedInitialMotionRef.current = true;
        playSmoothFullscreenPulse();
      }
      syncViewportFit();
    };

    syncViewportFit();

    window.addEventListener('click', handleClick, true);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('resize', syncViewportFit, { passive: true });
    window.addEventListener('orientationchange', syncViewportFit, {
      passive: true,
    });
    window.visualViewport?.addEventListener('resize', syncViewportFit, {
      passive: true,
    });

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (motionTimerRef.current) window.clearTimeout(motionTimerRef.current);
      if (veilTimerRef.current) window.clearTimeout(veilTimerRef.current);

      window.removeEventListener('click', handleClick, true);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('resize', syncViewportFit);
      window.removeEventListener('orientationchange', syncViewportFit);
      window.visualViewport?.removeEventListener('resize', syncViewportFit);

      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener(
        'webkitfullscreenchange',
        handleFullscreenChange
      );
      document.removeEventListener(
        'mozfullscreenchange',
        handleFullscreenChange
      );
      document.removeEventListener(
        'MSFullscreenChange',
        handleFullscreenChange
      );
    };
  }, []);

  if (!showMotionVeil) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] fullscreen-veil-pulse bg-[radial-gradient(circle_at_center,rgba(92,196,137,0.22)_0%,rgba(17,54,40,0.12)_55%,transparent_100%)]"
    />
  );
};
