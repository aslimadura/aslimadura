import React, { useState } from 'react';
import { Check, Loader2, ShieldCheck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ADMIN_WHATSAPP_DISPLAY } from '../utils/commerce';

export const GoogleSignInTermsDialog: React.FC = () => {
  const {
    isGoogleLoginPromptOpen,
    setIsGoogleLoginPromptOpen,
    hasAcceptedTerms,
    acceptTerms,
    loginWithGoogle,
    isAuthLoading,
  } = useStore();

  const [agreed, setAgreed] = useState<boolean>(hasAcceptedTerms);
  const [showError, setShowError] = useState<boolean>(false);

  if (!isGoogleLoginPromptOpen) return null;

  const handleContinueWithGoogle = () => {
    if (!agreed) {
      setShowError(true);
      return;
    }
    setShowError(false);
    acceptTerms();
    setIsGoogleLoginPromptOpen(false);
    // Invoke signInWithPopup directly within the user click gesture
    void loginWithGoogle();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="google-signin-terms-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-5 sm:p-6 shadow-2xl border border-slate-200/80 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#F9FCFA] border border-slate-200 flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.74-.06-1.46-.19-2.17H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.07Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <h2
                id="google-signin-terms-title"
                className="text-base font-extrabold text-[#13221B]"
              >
                Masuk dengan Akun Google
              </h2>
              <p className="text-xs text-[#64748B]">
                Akses belanja, ulasan pesanan &amp; program Affiliate Asli Madura
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsGoogleLoginPromptOpen(false)}
            aria-label="Tutup dialog masuk Google"
            className="min-h-[44px] min-w-[44px] -mt-1.5 -mr-1.5 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Concise Terms & Conditions Box */}
        <div className="rounded-2xl bg-[#F9FCFA] border border-slate-200/80 p-3.5 space-y-2 text-[11px] text-[#334155] leading-relaxed">
          <p className="font-extrabold text-[#113628] flex items-center gap-1.5 text-xs">
            <ShieldCheck className="w-4 h-4 text-[#2E8B57] shrink-0" />
            <span>Syarat &amp; Ketentuan yang Berlaku</span>
          </p>
          <ul className="space-y-1.5">
            <li className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-[#2E8B57] shrink-0 mt-0.5" />
              <span>
                Autentikasi dilakukan langsung melalui layanan resmi Google
                Account untuk keamanan identitas dan riwayat pesanan Anda.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-[#2E8B57] shrink-0 mt-0.5" />
              <span>
                Akun yang terdaftar secara otomatis mendapatkan kode Affiliate
                resmi (komisi 10%) yang tunduk pada ketentuan transaksi valid
                Asli Madura.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-[#2E8B57] shrink-0 mt-0.5" />
              <span>
                Data profil (nama, email, foto) digunakan hanya untuk layanan
                belanja, ulasan pembeli, pengiriman, dan layanan Admin resmi (
                {ADMIN_WHATSAPP_DISPLAY}).
              </span>
            </li>
          </ul>
        </div>

        {/* Explicit Agreement Checkbox */}
        <label className="flex items-start gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (e.target.checked) setShowError(false);
            }}
            className="mt-0.5 w-4 h-4 rounded accent-[#113628] cursor-pointer shrink-0"
          />
          <span className="text-xs text-[#13221B] leading-snug">
            Saya menyetujui <strong>Syarat &amp; Ketentuan</strong> serta{' '}
            <strong>Kebijakan Privasi</strong> Asli Madura yang berlaku.
          </span>
        </label>

        {showError && (
          <p
            role="alert"
            className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2"
          >
            Mohon centang persetujuan Syarat &amp; Ketentuan terlebih dahulu
            untuk masuk dengan Akun Google.
          </p>
        )}

        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setIsGoogleLoginPromptOpen(false)}
            className="min-h-[44px] px-4 rounded-full bg-slate-100 hover:bg-slate-200 text-[#13221B] text-xs font-bold transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={isAuthLoading}
            onClick={handleContinueWithGoogle}
            className="flex-1 min-h-[46px] px-5 rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2.5 shadow-md transition-all active:scale-98 cursor-pointer"
          >
            {isAuthLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#5CC489]" />
            ) : (
              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.74-.06-1.46-.19-2.17H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.07Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
              </span>
            )}
            <span>Lanjutkan Masuk dengan Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};
