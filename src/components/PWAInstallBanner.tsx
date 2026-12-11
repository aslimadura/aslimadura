import React, { useEffect, useState } from 'react';
import { Download, Share, Smartphone, WifiOff, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIOSDevice);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt
      );
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) return null;

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        aria-label="Instal Aplikasi"
        className={
          compact
            ? 'inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full bg-[#E8F5EE] text-[#113628] hover:bg-[#d7ede1] text-xs font-semibold transition-transform active:scale-95 whitespace-nowrap shrink-0 cursor-pointer'
            : 'w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#E8F5EE] border border-[#2E8B57]/20 text-[#113628] hover:bg-[#dff0e7] transition-colors cursor-pointer'
        }
      >
        <span className="flex items-center gap-2">
          <Download className="w-4 h-4 text-[#2E8B57] shrink-0" />
          <span className="font-semibold text-xs">Instal Aplikasi</span>
        </span>
        {!compact && (
          <span className="text-[11px] font-medium text-[#2E8B57] whitespace-nowrap">
            {isIOS ? 'Panduan iOS' : 'Gratis & Ringan'}
          </span>
        )}
      </button>

      {showGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-[#E8F5EE] flex items-center justify-center text-[#113628]">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    id="pwa-install-title"
                    className="text-base font-bold text-[#13221B]"
                  >
                    Instal Aplikasi
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Akses cepat, layar penuh &amp; hemat kuota
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Tutup panduan instal aplikasi"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-[#13221B] bg-[#F9FCFA] p-4 rounded-2xl border border-slate-100">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#113628] text-white font-bold flex items-center justify-center text-[11px] shrink-0">
                  1
                </span>
                <p>
                  <strong>Di iPhone / Safari:</strong> Ketuk ikon{' '}
                  <Share className="w-3.5 h-3.5 inline text-[#2E8B57]" />{' '}
                  <strong>Bagikan (Share)</strong> di bilah bawah browser, lalu
                  pilih <strong>&ldquo;Tambah ke Layar Utama&rdquo;</strong>.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#113628] text-white font-bold flex items-center justify-center text-[11px] shrink-0">
                  2
                </span>
                <p>
                  <strong>Di Android / Chrome Desktop:</strong> Ketuk ikon menu
                  tiga titik di kanan atas browser atau ikon install di bilah
                  alamat, lalu pilih{' '}
                  <strong>&ldquo;Instal Aplikasi&rdquo;</strong>.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="mt-4 w-full min-h-[44px] rounded-full bg-[#113628] text-white text-xs font-semibold hover:bg-[#194d39] transition-colors"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed top-16 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-[#113628] px-4 py-2 text-xs font-medium text-white shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#5CC489]" />
      <span>Mode Offline — Katalog tersimpan tetap dapat diakses</span>
    </div>
  );
};
